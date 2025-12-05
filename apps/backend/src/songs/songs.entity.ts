import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('songs')
export class Song {
  @PrimaryColumn()
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column({ length: 255 })
  artist: string;

  @Column({ length: 255, nullable: true })
  album?: string;

  @Column({ length: 500, nullable: true })
  cover_url?: string;

  @Column({ length: 255, nullable: true })
  spotify_track_id?: string;

  @Column({ length: 500, nullable: true })
  spotify_url?: string;

  @Column({ type: 'int', default: 0 })
  duration: number; // in seconds

  @Column({ type: 'int', default: 0 })
  sort_order: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
