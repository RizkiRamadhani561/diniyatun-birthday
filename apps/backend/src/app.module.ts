import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { GalleryModule } from './gallery/gallery.module';
import { LettersModule } from './letters/letters.module';
import { SongsModule } from './songs/songs.module';
import { MemoriesModule } from './memories/memories.module';
import { SpotifyModule } from './spotify/spotify.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: process.env.DB_TYPE === 'sqlite' ? 'sqlite' : 'mysql',
      host: process.env.DB_TYPE === 'sqlite' ? undefined : (process.env.DB_HOST || 'localhost'),
      port: process.env.DB_TYPE === 'sqlite' ? undefined : parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_TYPE === 'sqlite' ? undefined : (process.env.DB_USERNAME || 'root'),
      password: process.env.DB_TYPE === 'sqlite' ? undefined : (process.env.DB_PASSWORD || ''),
      database: process.env.DB_DATABASE || 'diniyatun_birthday',
      entities: [],
      synchronize: true, // Auto-create tables (for development)
      autoLoadEntities: true,
    }),
    AuthModule,
    GalleryModule,
    MemoriesModule,
    LettersModule,
    SongsModule,
    SpotifyModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
