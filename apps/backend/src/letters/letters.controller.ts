import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LettersService } from './letters.service';

@Controller('letters')
export class LettersController {
  constructor(private lettersService: LettersService) {}

  @Get()
  async getAll() {
    return this.lettersService.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() body: { title: string; content: string }) {
    return this.lettersService.create(body.title, body.content);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: { title: string; content: string }) {
    return this.lettersService.update(id, body.title, body.content);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.lettersService.delete(id);
    return { message: 'Deleted' };
  }
}
