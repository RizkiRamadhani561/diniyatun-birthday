import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { MemoriesService } from './memories.service';
import { MemoriesController } from './memories.controller';

@Module({
  imports: [
    MulterModule.register({
      dest: './uploads/memories',
    }),
  ],
  providers: [MemoriesService],
  controllers: [MemoriesController],
})
export class MemoriesModule {}
