import { Injectable } from '@nestjs/common';

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  album?: string;
  cover_url?: string;
  spotify_track_id?: string;
  spotify_url?: string;
  duration: number;
}

@Injectable()
export class SongsService {
  private songs: SongItem[] = [
    {
      id: '1',
      title: 'Perfect',
      artist: 'Ed Sheeran',
      album: '÷ (Divide)',
      cover_url: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96',
      spotify_track_id: '0tgVpDi06FyKpA1z0VMD4v',
      spotify_url: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v',
      duration: 263,
    },
    {
      id: '2',
      title: 'Cantik',
      artist: 'Kahitna',
      album: 'Kahitna',
      cover_url: 'https://i.scdn.co/image/ab67616d0000b273d4f4f4f4f4f4f4f4f4f4f4f4',
      spotify_track_id: '4uLU6hMCjMI75M1A2tKUQC',
      spotify_url: 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC',
      duration: 245,
    },
    {
      id: '3',
      title: 'All of Me',
      artist: 'John Legend',
      album: 'Love in the Future',
      cover_url: 'https://i.scdn.co/image/ab67616d0000b273c1bfa2b8e7f1a6a0e6c4e5e4',
      spotify_track_id: '3n3Ppam7vgaVa1iaRUc9LP',
      spotify_url: 'https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9LP',
      duration: 269,
    },
  ];

  async getAll(): Promise<SongItem[]> {
    return this.songs.filter(song => song);
  }

  async create(songData: Omit<SongItem, 'id'>): Promise<SongItem> {
    const id = Date.now().toString();
    const song: SongItem = { id, ...songData };
    this.songs.push(song);
    return song;
  }

  async update(id: string, songData: Partial<SongItem>): Promise<SongItem | null> {
    const index = this.songs.findIndex(s => s.id === id);
    if (index > -1) {
      this.songs[index] = { ...this.songs[index], ...songData };
      return this.songs[index];
    }
    return null;
  }

  async delete(id: string): Promise<void> {
    this.songs = this.songs.filter(s => s.id !== id);
  }
}
