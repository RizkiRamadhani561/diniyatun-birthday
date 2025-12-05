import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { promises as fs } from 'fs';
import * as path from 'path';
import { Gallery } from './gallery.entity';

@Injectable()
export class GalleryService {
  constructor(
    @InjectRepository(Gallery)
    private galleryRepository: Repository<Gallery>,
  ) {}

  async getAll(): Promise<Gallery[]> {
    return this.galleryRepository.find({
      order: { sort_order: 'ASC', created_at: 'DESC' },
    });
  }

  async add(file: Express.Multer.File, alt?: string): Promise<Gallery> {
    const id = Date.now().toString();
    const item = this.galleryRepository.create({
      id,
      filename: file.filename,
      url: `/uploads/gallery/${file.filename}`,
      alt,
    });
    return this.galleryRepository.save(item);
  }

  async delete(id: string): Promise<void> {
    const item = await this.galleryRepository.findOne({ where: { id } });
    if (item) {
      // Delete file from filesystem
      try {
        await fs.unlink(path.join('./uploads/gallery', item.filename));
      } catch (error) {
        // File might not exist, continue with database deletion
      }
      // Delete from database
      await this.galleryRepository.delete(id);
    }
  }
}
