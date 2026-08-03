export type TabId = 'all' | 'q1-poke3' | 'q2-pikesingle' | 'q3-rest-vs-graphql' | 'q4-movie' | 'q5-mutation';

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types?: string[];
  maxHP?: number;
  height?: number;
  weight?: number;
}

export interface Movie {
  title: string;
  rating: number;
  poster: string;
  director?: string;
  year?: number;
}

export interface PlaylistInput {
  name: string;
  description: string;
  isPublic: boolean;
}

export interface CreatedPlaylist {
  id: string;
  name: string;
  description: string;
  isPublic: boolean;
  tracksCount: number;
  createdAt: string;
}

export interface MutationExplanationLine {
  lineNum: number;
  code: string;
  explanation: string;
  category: 'header' | 'field' | 'subfield' | 'error';
}
