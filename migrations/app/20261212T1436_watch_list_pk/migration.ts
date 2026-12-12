#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/887a48a4649185121d1dca41888a291e10113bfca68b8725667a4ef4559af877/contract';
import endContract from '../../snapshots/887a48a4649185121d1dca41888a291e10113bfca68b8725667a4ef4559af877/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b50e9dface7bef2047e26d08f4c2c2682dd4f0ff08589260a4cf1ce81845c143/contract';
import startContract from '../../snapshots/b50e9dface7bef2047e26d08f4c2c2682dd4f0ff08589260a4cf1ce81845c143/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'WatchListItem',
        constraint: 'WatchListItem_userId_movieId_key',
        columns: ['userId', 'movieId'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
