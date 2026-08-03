export interface PresetQuery {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  query: string;
  variables?: string;
  expectedResultSnippet: string;
}

export const PRESET_QUERIES: PresetQuery[] = [
  {
    id: 'nested-playlist-by-id',
    stepNumber: 3,
    title: 'Step 3: Fetch Playlist by ID with Songs (Title & Artist)',
    description: 'Nested GraphQL query fetching Playlist "p1" name and its list of songs with title and artist.',
    query: `query GetPlaylistWithSongs($playlistId: ID!) {
  playlist(id: $playlistId) {
    id
    name
    songs {
      id
      title
      artist
    }
  }
}`,
    variables: JSON.stringify({ playlistId: 'p1' }, null, 2),
    expectedResultSnippet: `"name": "Classic Rock Anthems", "songs": [ ... ]`,
  },
  {
    id: 'songs-with-duration',
    stepNumber: 4,
    title: 'Step 4: Fetch All Songs with Title and Duration (Int!)',
    description: 'Query testing the new "duration" field added to the Song type in schema.graphql.',
    query: `query GetAllSongsWithDuration {
  songs {
    id
    title
    artist
    duration
  }
}`,
    variables: '{}',
    expectedResultSnippet: `"duration": 354`,
  },
  {
    id: 'schema-introspection',
    stepNumber: 5,
    title: 'Step 5: Schema Introspection (List Types & Fields)',
    description: 'Standard GraphQL Introspection query exploring schema types, fields, and argument details.',
    query: `query IntrospectSchema {
  __schema {
    queryType {
      name
    }
    types {
      name
      kind
      description
      fields {
        name
        description
        type {
          name
          kind
          ofType {
            name
            kind
          }
        }
      }
    }
  }
}`,
    variables: '{}',
    expectedResultSnippet: `"types": [ { "name": "Playlist", ... }, { "name": "Song", ... } ]`,
  },
  {
    id: 'all-playlists-and-songs',
    stepNumber: 2,
    title: 'Step 2 / Full Query: Fetch All Playlists & Complete Song Details',
    description: 'Fetches all playlists with all fields: ID, Name, Song Titles, Artists, and Durations.',
    query: `query GetAllPlaylistsAndSongs {
  playlists {
    id
    name
    songs {
      id
      title
      artist
      duration
    }
  }
}`,
    variables: '{}',
    expectedResultSnippet: `"playlists": [ ... ]`,
  },
  {
    id: 'add-song-mutation',
    stepNumber: 4,
    title: 'Mutation: Add New Song to Playlist',
    description: 'Mutation demonstrating dynamic creation of a song with title, artist, and duration.',
    query: `mutation AddSongToPlaylist($playlistId: ID!, $title: String!, $artist: String!, $duration: Int!) {
  addSongToPlaylist(
    playlistId: $playlistId
    title: $title
    artist: $artist
    duration: $duration
  ) {
    id
    name
    songs {
      id
      title
      artist
      duration
    }
  }
}`,
    variables: JSON.stringify(
      {
        playlistId: 'p1',
        title: 'Stairway to Heaven',
        artist: 'Led Zeppelin',
        duration: 482,
      },
      null,
      2
    ),
    expectedResultSnippet: `"title": "Stairway to Heaven", "duration": 482`,
  },
];
