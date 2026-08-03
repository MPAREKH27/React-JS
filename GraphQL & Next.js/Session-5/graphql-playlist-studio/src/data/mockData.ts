export interface SongData {
  id: string;
  title: string;
  artist: string;
  duration: number; // duration in seconds (Int!)
}

export interface PlaylistData {
  id: string;
  name: string;
  songIds: string[];
}

export const initialSongs: SongData[] = [
  { id: 's1', title: 'Bohemian Rhapsody', artist: 'Queen', duration: 354 },
  { id: 's2', title: 'Hotel California', artist: 'Eagles', duration: 391 },
  { id: 's3', title: 'Blinding Lights', artist: 'The Weeknd', duration: 200 },
  { id: 's4', title: 'Shape of You', artist: 'Ed Sheeran', duration: 233 },
  { id: 's5', title: 'Levitating', artist: 'Dua Lipa', duration: 203 },
  { id: 's6', title: "Sweet Child O' Mine", artist: 'Guns N\' Roses', duration: 356 },
];

export const initialPlaylists: PlaylistData[] = [
  { id: 'p1', name: 'Classic Rock Anthems', songIds: ['s1', 's2', 's6'] },
  { id: 'p2', name: 'Pop Hits 2026', songIds: ['s3', 's4', 's5'] },
  { id: 'p3', name: 'Chill Vibes & Study', songIds: ['s2', 's3'] },
];

class MockDatabase {
  private songs: SongData[] = [...initialSongs];
  private playlists: PlaylistData[] = [...initialPlaylists];

  getSongs(): SongData[] {
    return this.songs;
  }

  getSong(id: string): SongData | undefined {
    return this.songs.find((s) => s.id === id);
  }

  getPlaylists() {
    return this.playlists.map((p) => ({
      ...p,
      songs: p.songIds
        .map((sId) => this.getSong(sId))
        .filter((s): s is SongData => s !== undefined),
    }));
  }

  getPlaylist(id: string) {
    const p = this.playlists.find((pl) => pl.id === id);
    if (!p) return null;
    return {
      ...p,
      songs: p.songIds
        .map((sId) => this.getSong(sId))
        .filter((s): s is SongData => s !== undefined),
    };
  }

  createPlaylist(name: string) {
    const newPlaylist: PlaylistData = {
      id: `p${Date.now().toString(36)}`,
      name,
      songIds: [],
    };
    this.playlists.push(newPlaylist);
    return this.getPlaylist(newPlaylist.id)!;
  }

  addSongToPlaylist(playlistId: string, title: string, artist: string, duration: number) {
    const playlist = this.playlists.find((p) => p.id === playlistId);
    if (!playlist) {
      throw new Error(`Playlist with ID "${playlistId}" not found`);
    }

    const newSong: SongData = {
      id: `s${Date.now().toString(36)}`,
      title,
      artist,
      duration,
    };
    this.songs.push(newSong);
    playlist.songIds.push(newSong.id);

    return this.getPlaylist(playlistId)!;
  }

  updateSongDuration(id: string, duration: number) {
    const song = this.songs.find((s) => s.id === id);
    if (!song) return null;
    song.duration = duration;
    return song;
  }

  deleteSong(id: string): boolean {
    const index = this.songs.findIndex((s) => s.id === id);
    if (index === -1) return false;
    this.songs.splice(index, 1);
    // Remove from playlists
    this.playlists.forEach((p) => {
      p.songIds = p.songIds.filter((sId) => sId !== id);
    });
    return true;
  }

  reset() {
    this.songs = JSON.parse(JSON.stringify(initialSongs));
    this.playlists = JSON.parse(JSON.stringify(initialPlaylists));
  }
}

export const db = new MockDatabase();
