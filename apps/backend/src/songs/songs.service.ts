import { Injectable } from '@nestjs/common';
import axios from 'axios';

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  album?: string;
  cover_url?: string;
  audio_url?: string;
  deezer_id?: string;
  deezer_url?: string;
  duration: number;
}

@Injectable()
export class SongsService {
  private readonly DEEZER_API_BASE = 'https://api.deezer.com';

  private songs: SongItem[] = [
    {
      id: '1',
      title: 'Perfect',
      artist: 'Ed Sheeran',
      album: '÷ (Divide)',
      cover_url: 'https://cdns-images.dzcdn.net/images/cover/3cefc7def5f8a6d7b8b8b8b8b8b8b8b8/500x500-000000-80-0-0.jpg',
      deezer_id: '3135556', // Ed Sheeran - Perfect
      deezer_url: 'https://www.deezer.com/track/3135556',
      duration: 263,
    },
    {
      id: '2',
      title: 'Cantik',
      artist: 'Kahitna',
      album: 'Kahitna',
      cover_url: 'https://cdns-images.dzcdn.net/images/cover/4f4f4f4f4f4f4f4f4f4f4f4f4f4f4f4f/500x500-000000-80-0-0.jpg',
      deezer_id: '1126332', // Kahitna - Cantik
      deezer_url: 'https://www.deezer.com/track/1126332',
      duration: 245,
    },
    {
      id: '3',
      title: 'All of Me',
      artist: 'John Legend',
      album: 'Love in the Future',
      cover_url: 'https://cdns-images.dzcdn.net/images/cover/8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f/500x500-000000-80-0-0.jpg',
      deezer_id: '54834892', // John Legend - All of Me
      deezer_url: 'https://www.deezer.com/track/54834892',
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

  async searchDeezer(query: string): Promise<any[]> {
    try {
      const response = await axios.get(`${this.DEEZER_API_BASE}/search/track`, {
        params: {
          q: query,
          limit: 10,
        },
      });
      return response.data.data || [];
    } catch (error) {
      console.error('Deezer API search error:', error);
      return [];
    }
  }

  async getDeezerTrack(trackId: string): Promise<any> {
    try {
      const response = await axios.get(`${this.DEEZER_API_BASE}/track/${trackId}`);
      return response.data;
    } catch (error) {
      console.error('Deezer API track error:', error);
      return null;
    }
  }
}
