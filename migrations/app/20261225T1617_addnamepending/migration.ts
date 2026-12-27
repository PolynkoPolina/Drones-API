#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/37a5d76362e8facd3afb04d0cb55d9c8c67d90ca8825eb6f0983837aff08d93f/contract';
import startContract from '../../snapshots/37a5d76362e8facd3afb04d0cb55d9c8c67d90ca8825eb6f0983837aff08d93f/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/b32a3f53b585b3b15fa6f82fac7afb8205afc27df00f606b83c84e7bc9ef67de/contract';
import endContract from '../../snapshots/b32a3f53b585b3b15fa6f82fac7afb8205afc27df00f606b83c84e7bc9ef67de/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'PendingRegistration',
        column: 'name',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'name',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'PendingRegistration',
        constraint: 'PendingRegistration_email_key',
        columns: ['email'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
