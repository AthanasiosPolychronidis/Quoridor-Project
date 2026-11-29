import { Injectable } from '@nestjs/common';
import crypto from 'crypto';

@Injectable()
export class HmacService {
    hastHmac(token: string, secret: string): string {
        return crypto.createHmac('sha256', secret).update(token).digest('hex');
    }

    verifyHmac(token: string, secret: string, hmactoken: string): boolean {
        return this.hastHmac(token, secret) === hmactoken;
    }
}
