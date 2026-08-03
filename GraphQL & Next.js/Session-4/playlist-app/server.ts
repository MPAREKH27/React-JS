import express from 'express';
import cors from 'cors';
import path from 'path';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express4';
import { createServer as createViteServer } from 'vite';

interface Song {
  id: string;
  title: string;
  artist: string;
  createdAt: string;
}

let songsStore: Song[] = [
  {
    id: '1',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    createdAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
  },
  {
    id: '2',
    title: 'Hotel California',
    artist: 'Eagles',
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
  },
  {
    id: '3',
    title: 'Billie Jean',
    artist: 'Michael Jackson',
    createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
  },
];

let simulateNetworkDelay = 1200; // 1.2s delay to make optimistic updates visually clear

const typeDefs = `#graphql
  type Song {
    id: ID!
    title: String!
    artist: String!
    createdAt: String!
  }

  type Query {
    getSongs: [Song!]!
    getSongCount: Int!
  }

  type Mutation {
    addSong(title: String!, artist: String!): Song!
    updateSong(id: ID!, title: String!): Song!
    deleteSong(id: ID!): ID!
    resetPlaylist: [Song!]!
    setSimulatedDelay(delayMs: Int!): Int!
  }
`;

const resolvers = {
  Query: {
    getSongs: async () => {
      if (simulateNetworkDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, simulateNetworkDelay));
      }
      return songsStore;
    },
    getSongCount: async () => {
      if (simulateNetworkDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, simulateNetworkDelay));
      }
      return songsStore.length;
    },
  },
  Mutation: {
    addSong: async (_: unknown, { title, artist }: { title: string; artist: string }) => {
      if (simulateNetworkDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, simulateNetworkDelay));
      }
      const newSong: Song = {
        id: 'song-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        title: title.trim(),
        artist: artist.trim(),
        createdAt: new Date().toISOString(),
      };
      songsStore = [newSong, ...songsStore];
      return newSong;
    },
    updateSong: async (_: unknown, { id, title }: { id: string; title: string }) => {
      if (simulateNetworkDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, simulateNetworkDelay));
      }
      const index = songsStore.findIndex((s) => s.id === id);
      if (index === -1) {
        throw new Error(`Song with ID ${id} not found`);
      }
      songsStore[index] = {
        ...songsStore[index],
        title: title.trim(),
      };
      return songsStore[index];
    },
    deleteSong: async (_: unknown, { id }: { id: string }) => {
      if (simulateNetworkDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, simulateNetworkDelay));
      }
      const exists = songsStore.some((s) => s.id === id);
      if (!exists) {
        throw new Error(`Song with ID ${id} not found`);
      }
      songsStore = songsStore.filter((s) => s.id !== id);
      return id;
    },
    resetPlaylist: async () => {
      if (simulateNetworkDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, simulateNetworkDelay));
      }
      songsStore = [
        {
          id: '1',
          title: 'Bohemian Rhapsody',
          artist: 'Queen',
          createdAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
        },
        {
          id: '2',
          title: 'Hotel California',
          artist: 'Eagles',
          createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
        },
        {
          id: '3',
          title: 'Billie Jean',
          artist: 'Michael Jackson',
          createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
        },
      ];
      return songsStore;
    },
    setSimulatedDelay: (_: unknown, { delayMs }: { delayMs: number }) => {
      simulateNetworkDelay = Math.max(0, Math.min(5000, delayMs));
      return simulateNetworkDelay;
    },
  },
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await apolloServer.start();

  app.use(cors());
  app.use(express.json());

  app.use('/graphql', expressMiddleware(apolloServer));

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
    console.log(`GraphQL Endpoint available at http://0.0.0.0:${PORT}/graphql`);
  });
}

startServer();
