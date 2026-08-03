import { Pokemon, Movie, CreatedPlaylist, MutationExplanationLine } from '../types';

export const INITIAL_THREE_POKEMON: Pokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    types: ['Grass', 'Poison'],
    maxHP: 107,
  },
  {
    id: 2,
    name: 'ivysaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png',
    types: ['Grass', 'Poison'],
    maxHP: 156,
  },
  {
    id: 3,
    name: 'venusaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png',
    types: ['Grass', 'Poison'],
    maxHP: 230,
  },
];

export const POKEMON_DATABASE: Record<string, Pokemon> = {
  pikachu: {
    id: 25,
    name: 'pikachu',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    types: ['Electric'],
    maxHP: 820,
  },
  charizard: {
    id: 6,
    name: 'charizard',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
    types: ['Fire', 'Flying'],
    maxHP: 980,
  },
  mewtwo: {
    id: 150,
    name: 'mewtwo',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png',
    types: ['Psychic'],
    maxHP: 1060,
  },
  gengar: {
    id: 94,
    name: 'gengar',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',
    types: ['Ghost', 'Poison'],
    maxHP: 890,
  },
  snorlax: {
    id: 143,
    name: 'snorlax',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png',
    types: ['Normal'],
    maxHP: 1250,
  },
  eevee: {
    id: 133,
    name: 'eevee',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
    types: ['Normal'],
    maxHP: 740,
  },
};

export const MOVIE_DATABASE: Record<string, Movie> = {
  inception: {
    title: 'Inception',
    rating: 8.8,
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
    director: 'Christopher Nolan',
    year: 2010,
  },
  interstellar: {
    title: 'Interstellar',
    rating: 8.7,
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    director: 'Christopher Nolan',
    year: 2014,
  },
  'the dark knight': {
    title: 'The Dark Knight',
    rating: 9.0,
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    director: 'Christopher Nolan',
    year: 2008,
  },
};

export const MUTATION_EXPLANATIONS: MutationExplanationLine[] = [
  {
    lineNum: 1,
    code: 'mutation CreateSpotifyPlaylist($userId: ID!, $input: CreatePlaylistInput!) {',
    explanation: 'Declares a GraphQL mutation named CreateSpotifyPlaylist expecting two required variables: $userId (ID) and $input (CreatePlaylistInput).',
    category: 'header',
  },
  {
    lineNum: 2,
    code: '  createPlaylist(userId: $userId, input: $input) {',
    explanation: 'Calls the root mutation field createPlaylist on the GraphQL server, passing the target userId and input payload.',
    category: 'field',
  },
  {
    lineNum: 3,
    code: '    playlist {',
    explanation: 'Requests the newly created playlist object from the mutation response.',
    category: 'subfield',
  },
  {
    lineNum: 4,
    code: '      id',
    explanation: 'Selects the server-generated unique identifier string for the new playlist.',
    category: 'subfield',
  },
  {
    lineNum: 5,
    code: '      name',
    explanation: 'Selects the title given to the playlist (e.g., "Late Night Vibes").',
    category: 'subfield',
  },
  {
    lineNum: 6,
    code: '      description',
    explanation: 'Selects the description text associated with the playlist.',
    category: 'subfield',
  },
  {
    lineNum: 7,
    code: '      isPublic',
    explanation: 'Selects the boolean flag indicating whether the playlist is public on Spotify.',
    category: 'subfield',
  },
  {
    lineNum: 8,
    code: '      tracksCount',
    explanation: 'Selects the count of tracks currently inside the new playlist.',
    category: 'subfield',
  },
  {
    lineNum: 9,
    code: '    }',
    explanation: 'Closes the playlist sub-selection block.',
    category: 'subfield',
  },
  {
    lineNum: 10,
    code: '    userErrors {',
    explanation: 'Requests an array of error objects if validation or business logic rules fail during creation.',
    category: 'error',
  },
  {
    lineNum: 11,
    code: '      field',
    explanation: 'Selects the specific input field name associated with the validation error.',
    category: 'error',
  },
  {
    lineNum: 12,
    code: '      message',
    explanation: 'Selects the readable description message explaining why the mutation failed.',
    category: 'error',
  },
  {
    lineNum: 13,
    code: '    }',
    explanation: 'Closes the userErrors sub-selection block.',
    category: 'error',
  },
  {
    lineNum: 14,
    code: '  }',
    explanation: 'Closes the createPlaylist mutation field block.',
    category: 'field',
  },
  {
    lineNum: 15,
    code: '}',
    explanation: 'Closes the main mutation document.',
    category: 'header',
  },
];
