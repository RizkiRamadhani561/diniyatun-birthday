import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('songs')
export class Song {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  artist: string;

  @Column({ nullable: true })
  album?: string;

  @Column({ nullable: true })
  cover_url?: string;

  @Column({ nullable: true })
  audio_url?: string;

  @Column({ nullable: true })
  spotify_url?: string;

  @Column({ default: 0 })
  duration: number; // in seconds

  @Column({ default: 0 })
  sort_order: number;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
