#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/58fffdc123830edd38e032162e60ec2453a4d8f2bc26c2bf5836f23f27237a38/contract';
import startContract from '../../snapshots/58fffdc123830edd38e032162e60ec2453a4d8f2bc26c2bf5836f23f27237a38/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/87031a9278c57de5467adaefcfc952766a94ba2be725d0fff001d6e36c52860f/contract';
import endContract from '../../snapshots/87031a9278c57de5467adaefcfc952766a94ba2be725d0fff001d6e36c52860f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.alterColumnType({
        schema: 'public',
        table: 'User',
        column: 'passwordHash',
        type: 'text',
        operationClass: 'widening',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
