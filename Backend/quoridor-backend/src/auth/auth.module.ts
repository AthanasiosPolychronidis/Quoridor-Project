import 'dotenv/config';
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtAccessStrategy, JwtRefreshStrategy } from './strategies/jwt.strategy.js';
import { DatabaseModule } from '../database/database.module.js';
import { HmacService } from './hmac.service.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, HmacService, JwtAccessStrategy, JwtRefreshStrategy],
  imports: [JwtModule.register({}), DatabaseModule],
})
export class AuthModule {}
