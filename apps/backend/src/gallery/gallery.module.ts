import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { GalleryService } from './gallery.service';
import { GalleryController } from './gallery.controller';
import { Gallery } from './gallery.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Gallery]),
    MulterModule.register({
      dest: './uploads/gallery',
    }),
  ],
  providers: [GalleryService],
  controllers: [GalleryController],
})
export class GalleryModule {}
