import { Injectable } from '@nestjs/common';

export interface LetterItem {
  id: string;
  title: string;
  content: string;
  category?: string;
}

@Injectable()
export class LettersService {
  private letters: LetterItem[] = [
    {
      id: '1',
      title: 'Happy Birthday, Diniyatun!',
      content: `Dear Diniyatun,

Happy 20th Birthday! Today marks another beautiful year of your amazing life. You are the love of my life, my best friend, and my everything.

Every moment with you is a treasure. Your smile lights up my world, your laughter is my favorite sound, and your love makes every day magical.

Here's to many more years of adventures, love, and happiness together!

Forever yours,
❤️`,
      category: 'birthday',
    },
  ];

  async getAll(): Promise<LetterItem[]> {
    return this.letters;
  }

  async create(title: string, content: string, category?: string): Promise<LetterItem> {
    const id = Date.now().toString();
    const letter: LetterItem = { id, title, content, category };
    this.letters.push(letter);
    return letter;
  }

  async update(id: string, title: string, content: string, category?: string): Promise<LetterItem | null> {
    const index = this.letters.findIndex(l => l.id === id);
    if (index > -1) {
      this.letters[index] = { id, title, content, category };
      return this.letters[index];
    }
    return null;
  }

  async delete(id: string): Promise<void> {
    this.letters = this.letters.filter(l => l.id !== id);
  }
}
