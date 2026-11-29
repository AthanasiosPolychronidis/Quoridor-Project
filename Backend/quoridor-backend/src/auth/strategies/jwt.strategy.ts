import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from '../auth.service.js';
import { Request } from 'express';
import { HmacService } from '../hmac.service.js';

function getAccessSecret(): string {
        const secret = process.env['JWT_ACCESS_SECRET'];
        if (!secret) {
            throw new Error('JWT access secret is not defined');
        }
        return secret;
    }

function getRefreshSecret(): string {
        const secret = process.env['JWT_REFRESH_SECRET'];
        if (!secret) {
            throw new Error('JWT refresh secret is not defined');
        }
        return secret;
    }

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(Strategy, 'jwt-access') {
    constructor(private authService: AuthService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: getAccessSecret()
        });
    }

    async validate(payload: any) {
        return payload;
    }
}

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(private authService: AuthService, private hmacService: HmacService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: getRefreshSecret(),
            passReqToCallback: true
        });
    }

    async validate(req: Request, payload: any) {
        const refreshToken = req.headers.authorization?.split(' ')[1];
        if (!refreshToken) {
            throw new Error('Refresh token is missing');
        }
        const user = await this.authService.db.orm.User.where((u) => u.id.eq(payload.id)).first();
        if (!user || !user.refreshToken) {
            throw new Error('User not found or refresh token is missing');
        }
        const valid = await this.hmacService.verifyHmac(user.refreshToken, refreshToken, process.env['HMAC_SECRET'] || '');
        if (!valid) {
            throw new Error('Invalid refresh token');
        }
        return payload;
    }
}