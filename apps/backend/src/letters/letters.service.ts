import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Letter } from './letters.entity';

@Injectable()
export class LettersService {
  constructor(
    @InjectRepository(Letter)
    private lettersRepository: Repository<Letter>,
  ) {}

  async getAll(): Promise<Letter[]> {
    return this.lettersRepository.find({
      where: { is_active: true },
      order: { sort_order: 'ASC', created_at: 'DESC' },
    });
  }

  async create(title: string, content: string, category?: string): Promise<Letter> {
    const id = Date.now().toString();
    const letter = this.lettersRepository.create({
      id,
      title,
      content,
      category,
    });
    return this.lettersRepository.save(letter);
  }

  async update(id: string, title: string, content: string, category?: string): Promise<Letter | null> {
    const result = await this.lettersRepository.update(id, { title, content, category });
    if (result.affected && result.affected > 0) {
      return this.lettersRepository.findOne({ where: { id } });
    }
    return null;
  }

  async delete(id: string): Promise<void> {
    await this.lettersRepository.delete(id);
  }
}
