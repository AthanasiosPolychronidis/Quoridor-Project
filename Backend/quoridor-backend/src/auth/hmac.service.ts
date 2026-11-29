import { Injectable } from '@nestjs/common';
import crypto from 'crypto';

@Injectable()
export class HmacService {
    hashHmac(token: string, secret: string): string {
        return crypto.createHmac('sha256', secret).update(token).digest('hex');
    }

    verifyHmac(hmactoken: string, token: string, secret: string): boolean {
        return this.hashHmac(token, secret) === hmactoken;
    }
}
