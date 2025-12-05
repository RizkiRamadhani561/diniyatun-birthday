import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SongsService } from './songs.service';
import { Song } from './songs.entity';

@Controller('songs')
export class SongsController {
  constructor(private songsService: SongsService) {}

  @Get()
  async getAll() {
    return this.songsService.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() songData: Omit<Song, 'id' | 'created_at' | 'updated_at'>) {
    return this.songsService.create(songData);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() songData: Partial<Song>) {
    return this.songsService.update(id, songData);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.songsService.delete(id);
    return { message: 'Deleted' };
  }
}
