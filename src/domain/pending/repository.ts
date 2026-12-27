
import type { UserPending } from "./entity";

export interface NewUserPending {
	email: string;
	passwordHash: string;
	verificationJti: string;
	name: string;
	expiresAt: Date;
}

export interface PendingRepository {
	create(data: NewUserPending): Promise<UserPending>;
	update(
		id: number,
		data: {
			verificationJti: string;
			expiresAt: Date;
		},
	): Promise<void>;
	delete(id: number): Promise<void>;
	findById(id: number): Promise<UserPending | null>;
	findByEmail(email: string): Promise<UserPending | null>;
}
