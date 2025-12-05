import { Controller, Get, Post, Delete, Param, UseGuards, UploadedFile, UseInterceptors, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { MemoriesService } from './memories.service';

@Controller('memories')
export class MemoriesController {
  constructor(private memoriesService: MemoriesService) {}

  @Get()
  async getAll() {
    return this.memoriesService.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { caption: string; memoryDate: string }
  ) {
    return this.memoriesService.add(file, body.caption, body.memoryDate);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.memoriesService.delete(id);
    return { message: 'Deleted' };
  }
}
