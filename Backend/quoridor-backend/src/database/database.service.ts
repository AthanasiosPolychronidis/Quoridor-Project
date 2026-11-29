import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { db } from '../prisma/db.js';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  readonly client = db;

  get orm() {
    return this.client.orm.public;
  }

  async onModuleDestroy() {
    await this.client.close();
  }
}