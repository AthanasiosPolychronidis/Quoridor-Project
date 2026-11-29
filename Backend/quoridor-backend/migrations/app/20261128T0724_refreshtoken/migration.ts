#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/c9292353270c1ddb2b147b6dba028eeeafc5f54bbbfa1f7c80ef0cca0fa3297d/contract';
import startContract from '../../snapshots/c9292353270c1ddb2b147b6dba028eeeafc5f54bbbfa1f7c80ef0cca0fa3297d/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d61e4bf9054f7897fefcbb40bb292e3a50669465a0c47dc15b487b9b475fc10c/contract';
import endContract from '../../snapshots/d61e4bf9054f7897fefcbb40bb292e3a50669465a0c47dc15b487b9b475fc10c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('refreshToken', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
