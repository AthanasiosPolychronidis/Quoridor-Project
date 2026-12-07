import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { DatabaseModule } from './database/database.module.js';
import { EventsModule } from './events/events.module.js';
import { LobbiesModule } from './lobbies/lobbies.module.js';
import { TestedModule } from './tested/tested.module.js';

@Module({
  imports: [UsersModule, AuthModule, DatabaseModule, EventsModule, LobbiesModule, TestedModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
