import { Body, Controller, Post, Get, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UseGuards } from '@nestjs/common';
import { JwtAccessGuard, JwtRefreshGuard } from './guards/jwt.guard.js';
import type { Request } from 'express';
import { HmacService } from './hmac.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly hmacService: HmacService) {}

    @Post('login')
    async login(@Body() body: { username: string; password: string}) {
      return this.authService.validateUser(body.username, body.password);
    }

    @Post('register')
    async register(@Body() body: { email: string; username: string; name: string; password: string }) {
      return this.authService.registerUser(body.email, body.username, body.name, body.password);
    }

    @Post('logout')
    @UseGuards(JwtRefreshGuard)
    @HttpCode(HttpStatus.OK)
    async logout(@Req() req: Request) {
      const user = req.user as { id: number };
      return this.authService.logoutUser(user.id);
    }

    @Post('refreshTokens')
    @UseGuards(JwtRefreshGuard)
    async refreshTokens(@Req() req: Request) {
      const user = req.user as { username: string; id: number };
      return this.authService.refreshTokens(user);
    }

    @Get('status')
    @UseGuards(JwtAccessGuard)
    async status() {
      return { message: 'User is authenticated' };
    }
}
