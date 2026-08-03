import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { graphql, buildSchema, GraphQLSchema } from 'graphql';
import { createServer as createViteServer } from 'vite';
import { db } from './src/data/mockData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let currentSchemaString = '';
let currentSchema: GraphQLSchema | null = null;
const schemaPath = path.join(process.cwd(), 'schema.graphql');

function loadSchemaFromDisk(): { schemaString: string; schema: GraphQLSchema | null; error: string | null } {
  try {
    if (fs.existsSync(schemaPath)) {
      currentSchemaString = fs.readFileSync(schemaPath, 'utf-8');
      currentSchema = buildSchema(currentSchemaString);
      return { schemaString: currentSchemaString, schema: currentSchema, error: null };
    } else {
      return { schemaString: '', schema: null, error: 'schema.graphql file does not exist' };
    }
  } catch (err: any) {
    console.error('Error compiling GraphQL schema:', err);
    return { schemaString: currentSchemaString, schema: currentSchema, error: err.message };
  }
}

// Initial schema load
loadSchemaFromDisk();

const rootResolvers = {
  playlist: ({ id }: { id: string }) => {
    return db.getPlaylist(id);
  },
  playlists: () => {
    return db.getPlaylists();
  },
  song: ({ id }: { id: string }) => {
    return db.getSong(id);
  },
  songs: () => {
    return db.getSongs();
  },
  createPlaylist: ({ name }: { name: string }) => {
    return db.createPlaylist(name);
  },
  addSongToPlaylist: ({
    playlistId,
    title,
    artist,
    duration,
  }: {
    playlistId: string;
    title: string;
    artist: string;
    duration: number;
  }) => {
    return db.addSongToPlaylist(playlistId, title, artist, duration);
  },
  updateSongDuration: ({ id, duration }: { id: string; duration: number }) => {
    return db.updateSongDuration(id, duration);
  },
  deleteSong: ({ id }: { id: string }) => {
    return db.deleteSong(id);
  },
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get raw schema.graphql endpoint
  app.get('/api/schema', (req, res) => {
    const { schemaString, error } = loadSchemaFromDisk();
    res.json({
      schema: schemaString,
      isValid: !error,
      error,
    });
  });

  // Update schema.graphql endpoint
  app.post('/api/schema', (req, res) => {
    const { schema } = req.body;
    if (typeof schema !== 'string') {
      return res.status(400).json({ error: 'Schema content must be a string' });
    }

    try {
      // Validate schema compilation before writing
      const newCompiledSchema = buildSchema(schema);
      fs.writeFileSync(schemaPath, schema, 'utf-8');
      currentSchemaString = schema;
      currentSchema = newCompiledSchema;
      return res.json({
        success: true,
        schema: currentSchemaString,
        message: 'schema.graphql updated successfully!',
      });
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        error: `Schema Syntax Error: ${err.message}`,
      });
    }
  });

  // Mock DB endpoints
  app.get('/api/db', (req, res) => {
    res.json({
      playlists: db.getPlaylists(),
      songs: db.getSongs(),
    });
  });

  app.post('/api/db/reset', (req, res) => {
    db.reset();
    res.json({
      success: true,
      message: 'Database reset to initial state',
      playlists: db.getPlaylists(),
      songs: db.getSongs(),
    });
  });

  // Handler for GraphQL query execution
  const handleGraphQLRequest = async (req: express.Request, res: express.Response) => {
    const startTime = Date.now();
    let query = req.body?.query || req.query?.query;
    let variables = req.body?.variables || req.query?.variables;
    let operationName = req.body?.operationName || req.query?.operationName;

    if (typeof variables === 'string') {
      try {
        variables = JSON.parse(variables);
      } catch (e) {
        // ignore parse error
      }
    }

    if (!query) {
      return res.status(400).json({
        errors: [{ message: 'Must provide query string.' }],
      });
    }

    if (!currentSchema) {
      const loadResult = loadSchemaFromDisk();
      if (!loadResult.schema) {
        return res.status(500).json({
          errors: [{ message: `Schema error: ${loadResult.error}` }],
        });
      }
    }

    try {
      const result = await graphql({
        schema: currentSchema!,
        source: query,
        rootValue: rootResolvers,
        variableValues: variables,
        operationName: operationName,
      });

      const executionTimeMs = Date.now() - startTime;
      res.setHeader('X-Response-Time', `${executionTimeMs}ms`);
      return res.json({
        ...result,
        extensions: {
          executionTimeMs,
        },
      });
    } catch (err: any) {
      return res.status(500).json({
        errors: [{ message: err.message || 'Internal GraphQL execution error' }],
      });
    }
  };

  // GraphQL endpoint aliases for flexibility (/graphql and /api/graphql)
  app.post('/graphql', handleGraphQLRequest);
  app.get('/graphql', handleGraphQLRequest);
  app.post('/api/graphql', handleGraphQLRequest);
  app.get('/api/graphql', handleGraphQLRequest);

  // Serve Vite in dev or static files in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 GraphQL Express Server ready at http://0.0.0.0:${PORT}/graphql`);
  });
}

startServer();
