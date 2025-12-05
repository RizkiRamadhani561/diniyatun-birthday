import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

export interface MemoryItem {
  id: string;
  filename: string;
  url: string;
  caption: string;
  memory_date: string;
}

@Injectable()
export class MemoriesService {
  private memories: MemoryItem[] = [];

  async getAll(): Promise<MemoryItem[]> {
    return this.memories;
  }

  async add(file: Express.Multer.File, caption: string, memoryDate: string): Promise<MemoryItem> {
    const id = Date.now().toString();
    const item: MemoryItem = {
      id,
      filename: file.filename,
      url: `/uploads/memories/${file.filename}`,
      caption,
      memory_date: memoryDate,
    };
    this.memories.push(item);
    return item;
  }

  async delete(id: string): Promise<void> {
    const index = this.memories.findIndex(item => item.id === id);
    if (index > -1) {
      const item = this.memories[index];
      await fs.unlink(path.join('./uploads/memories', item.filename));
      this.memories.splice(index, 1);
    }
  }
}
