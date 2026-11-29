#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/15a6de0c7c6d0727b5358045c3d245316d231f6b7fbdcaf16b888a6597aad634/contract';
import endContract from '../../snapshots/15a6de0c7c6d0727b5358045c3d245316d231f6b7fbdcaf16b888a6597aad634/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d61e4bf9054f7897fefcbb40bb292e3a50669465a0c47dc15b487b9b475fc10c/contract';
import startContract from '../../snapshots/d61e4bf9054f7897fefcbb40bb292e3a50669465a0c47dc15b487b9b475fc10c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setNotNull({ schema: 'public', table: 'User', column: 'username' }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_username_key',
        columns: ['username'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
