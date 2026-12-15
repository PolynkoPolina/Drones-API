#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/37a5d76362e8facd3afb04d0cb55d9c8c67d90ca8825eb6f0983837aff08d93f/contract';
import endContract from '../../snapshots/37a5d76362e8facd3afb04d0cb55d9c8c67d90ca8825eb6f0983837aff08d93f/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/87031a9278c57de5467adaefcfc952766a94ba2be725d0fff001d6e36c52860f/contract';
import startContract from '../../snapshots/87031a9278c57de5467adaefcfc952766a94ba2be725d0fff001d6e36c52860f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'PendingRegistration',
        columns: [
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('verificationJti', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PendingRegistration',
        constraint: 'PendingRegistration_id_key',
        columns: ['id'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
