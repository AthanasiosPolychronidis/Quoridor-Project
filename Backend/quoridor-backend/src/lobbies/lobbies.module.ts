import { Module } from '@nestjs/common';
import { LobbiesService } from './lobbies.service.js';
import { LobbiesController } from './lobbies.controller.js';

@Module({
  controllers: [LobbiesController],
  providers: [LobbiesService],
})
export class LobbiesModule {}
