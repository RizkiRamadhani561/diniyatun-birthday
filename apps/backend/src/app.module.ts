import { Module } from '@nestjs/common';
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
    // Temporarily disabled database for deployment testing
    // Will re-enable once Railway database is properly configured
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
