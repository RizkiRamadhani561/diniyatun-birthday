import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

export interface GalleryItem {
  id: string;
  filename: string;
  url: string;
  alt?: string;
}

@Injectable()
export class GalleryService {
  private gallery: GalleryItem[] = [];

  async getAll(): Promise<GalleryItem[]> {
    return this.gallery;
  }

  async add(file: Express.Multer.File, alt?: string): Promise<GalleryItem> {
    const id = Date.now().toString();
    const item: GalleryItem = {
      id,
      filename: file.filename,
      url: `/uploads/gallery/${file.filename}`,
      alt,
    };
    this.gallery.push(item);
    return item;
  }

  async delete(id: string): Promise<void> {
    const index = this.gallery.findIndex(item => item.id === id);
    if (index > -1) {
      const item = this.gallery[index];
      await fs.unlink(path.join('./uploads/gallery', item.filename));
      this.gallery.splice(index, 1);
    }
  }
}
