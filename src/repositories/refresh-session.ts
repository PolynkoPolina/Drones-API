import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { RefreshSessionRepository } from "../domain/refresh-session/repository.js";
import type { Contract } from "../prisma/contract.js";

export function createRefreshSessionRepository(
	db: PostgresClient<Contract>,
): RefreshSessionRepository {
	return {
		async create(data) {
			await db.orm.public.RefreshSession.where({
				userId: data.userId,
			}).upsert({create: data, update: data});
		},

		async getByHash(hash) {
			return db.orm.public.RefreshSession.where({
				tokenHash: hash,
			}).first();
		},

		async rotate({ oldHash, newHash, expiresAt }) {
			const changed = await db.orm.public.RefreshSession.where({
				tokenHash: oldHash,
			}).update({ tokenHash: newHash, expiresAt });
			return changed !== null;
		},

		async deleteByHash(hash) {
			await db.orm.public.RefreshSession.where({
				tokenHash: hash,
			}).delete();
		},
	};
}
