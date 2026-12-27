import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { PendingRepository } from "../domain/pending/repository";
import type { Contract } from "../prisma/contract";

export function createUserPendingRepository(
	db: PostgresClient<Contract>,
): PendingRepository {
	return {
		async create(data) {
			const result = await db.orm.public.PendingRegistration.create({
				email: data.email,
				passwordHash: data.passwordHash,
				verificationJti: data.verificationJti,
				name: data.name,
				expiresAt: data.expiresAt,
			});
			return result
		},
		async update(id, data) {
			await db.orm.public.PendingRegistration.where({ id: id }).update({
				verificationJti: data.verificationJti,
                expiresAt: data.expiresAt
			});
		},
		async delete(id) {
			await db.orm.public.PendingRegistration.where({ id: id }).delete();
		},
		async findById(id) {
			return await db.orm.public.PendingRegistration.where({ id: id }).first();
		},
		async findByEmail(email) {
			return await db.orm.public.PendingRegistration.where({ email: email }).first();
		},
		
	};
}
