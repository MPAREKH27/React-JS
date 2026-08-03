export interface Song {
  id: string;
  title: string;
  artist: string;
  createdAt: string;
  __typename?: string;
}

export interface GetSongsData {
  getSongs: Song[];
  getSongCount: number;
}

export interface AddSongData {
  addSong: Song;
}

export interface AddSongVars {
  title: string;
  artist: string;
}

export interface UpdateSongData {
  updateSong: Song;
}

export interface UpdateSongVars {
  id: string;
  title: string;
}

export interface DeleteSongData {
  deleteSong: string;
}

export interface DeleteSongVars {
  id: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  type: 'MUTATION_START' | 'OPTIMISTIC_RESPONSE' | 'MUTATION_SUCCESS' | 'MUTATION_ERROR' | 'CACHE_UPDATE';
  title: string;
  details: string;
  isOptimistic?: boolean;
}
