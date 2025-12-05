import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from './songs.entity';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songsRepository: Repository<Song>,
  ) {}

  async getAll(): Promise<Song[]> {
    return this.songsRepository.find({
      order: { sort_order: 'ASC', created_at: 'DESC' },
    });
  }

  async create(songData: Omit<Song, 'id' | 'created_at' | 'updated_at'>): Promise<Song> {
    const song = this.songsRepository.create(songData);
    return this.songsRepository.save(song);
  }

  async update(id: string, songData: Partial<Song>): Promise<Song | null> {
    const result = await this.songsRepository.update(id, songData);
    if (result.affected && result.affected > 0) {
      return this.songsRepository.findOne({ where: { id } });
    }
    return null;
  }

  async delete(id: string): Promise<void> {
    await this.songsRepository.delete(id);
  }
}
