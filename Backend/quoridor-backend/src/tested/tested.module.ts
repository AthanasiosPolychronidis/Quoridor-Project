import { Module } from '@nestjs/common';
import { TestedService } from './tested.service.js';
import { TestedGateway } from './tested.gateway.js';

@Module({
  providers: [TestedGateway, TestedService],
})
export class TestedModule {}
