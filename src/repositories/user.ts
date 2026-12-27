import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { Contract } from "../prisma/contract";
import type { UserRepository } from "../domain/user/repository.js";
import { ConflictError } from "../shared/errors/errors.js";

export function createUserRepository(
	db: PostgresClient<Contract>,
): UserRepository {
	return {
		async getByEmail(email) {
			return await db.orm.public.User.where({ email }).first();
		},
		async create(data) {
			try {
				const user = await db.orm.public.User.create({
					email: data.email,
					passwordHash: data.passwordHash,
					name: data.name,
				});
				const { passwordHash, ...publicUser } = user;
				return publicUser;
			} catch (error) {
				if (
					error instanceof Error &&
					"sqlState" in error &&
					error.sqlState === "23505"
				) {
					throw new ConflictError("Email");
				}
				throw error;
			}
		},
		async getById(id) {
			return db.orm.public.User.where({ id: id }).first();
		},
		async createFromPending(data) {
			return db.transaction(async (tx) => {
				const user = await this.create({
					email: data.email,
					passwordHash: data.passwordHash,
					name: data.name,
				});
				await tx.orm.public.PendingRegistration.where({id: data.pendingId}).delete();
				return user;
			});
		},
	};
}
