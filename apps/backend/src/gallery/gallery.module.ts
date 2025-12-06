import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { GalleryService } from './gallery.service';
import { GalleryController } from './gallery.controller';

@Module({
  imports: [
    MulterModule.register({
      dest: './uploads/gallery',
    }),
  ],
  providers: [GalleryService],
  controllers: [GalleryController],
})
export class GalleryModule {}
