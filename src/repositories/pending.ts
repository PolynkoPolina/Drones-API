import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { PendingRepository } from "../domain/pending/repository";
import type { Contract } from "../prisma/contract";

export function createUserPending(
	db: PostgresClient<Contract>,
): PendingRepository {
	return {
		async create(data) {
			return await db.orm.public.PendingRegistration.create({
				email: data.email,
				passwordHash: data.passwordHash,
				verificationJti: data.verificationJti,
				expiresAt: data.expiresAt,
			});
		},
		async update(id, verificationJti) {
			await db.orm.public.PendingRegistration.where({ id: id }).update({
			    verificationJti: verificationJti
		    });
		},
        async delete(id){
            await db.orm.public.PendingRegistration.where({ id: id }).delete()
        }
	};
}
