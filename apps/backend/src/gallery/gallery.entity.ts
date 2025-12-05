import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('gallery')
export class Gallery {
  @PrimaryColumn()
  id: string;

  @Column({ length: 255 })
  filename: string;

  @Column({ length: 500 })
  url: string;

  @Column({ length: 255, nullable: true })
  alt?: string;

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
