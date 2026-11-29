import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from '../database/database.service.js';
import argon2 from 'argon2';
import { HmacService } from './hmac.service.js';

@Injectable()
export class AuthService {
    constructor(readonly jwtService: JwtService, readonly db: DatabaseService, readonly hmacService: HmacService) {}

    async generateTokens(payload: { username: string | null; id: number }) {
        const access_token = await this.jwtService.signAsync(payload, { 
            secret: process.env['JWT_ACCESS_SECRET'], 
            expiresIn: '5m' 
        });
        const refresh_token = await this.jwtService.signAsync(payload, { 
            secret: process.env['JWT_REFRESH_SECRET'], 
            expiresIn: '7d' 
        });
        return { access_token: access_token, refresh_token: refresh_token };
    }

    async validateUser(username: string, password: string) {
        const user = await this.db.orm.User.where((u) => u.username.eq(username)).first();
        if (!user || !(await argon2.verify(user.password, password))) { throw new Error('User not found'); }
        const payload = { username: user.username, id: user.id };
        const tokens = await this.generateTokens(payload);
        const refreshToken = await this.hmacService.hashHmac(tokens.refresh_token, process.env['HMAC_SECRET'] || '');
        await this.db.orm.User.where((u) => u.id.eq(user.id)).update({ refreshToken });
        return tokens;
    }

    async registerUser(email: string, username: string, name: string, password: string) {
        const existingUser = await this.db.orm.User.where((u) => u.email.eq(email)).first();
        if (existingUser) {
             throw new Error('User with this email already exists');
        }
        const hashedPassword = await argon2.hash(password);
        const newUser = await this.db.orm.User.create({ email, username, name, password: hashedPassword });
        const payload = { username: newUser.username, id: newUser.id };
        const tokens = await this.generateTokens(payload);
        const refreshToken = await this.hmacService.hashHmac(tokens.refresh_token, process.env['HMAC_SECRET'] || '');
        await this.db.orm.User.where((u) => u.id.eq(newUser.id)).update({ refreshToken });
        return tokens;
    }

    async refreshTokens(user: { username: string | null; id: number }) {
        const tokens = await this.generateTokens({ username: user.username, id: user.id });
        const refreshToken = this.hmacService.hashHmac(tokens.refresh_token, process.env['HMAC_SECRET'] || '');
        await this.db.orm.User.where((u) => u.id.eq(user.id)).update({ refreshToken });
        return tokens;
    }

    async logoutUser(userId: number) {
        await this.db.orm.User.where((u) => u.id.eq(userId)).update({ refreshToken: null });
        return { message: 'User logged out successfully' };
    }
}