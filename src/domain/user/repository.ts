import type { PublicUser, User } from "./entity.js";

export type NewUser = Omit<User, "id">;

export interface UserRepository {
	getByEmail(email: string): Promise<User | null>;
	getById(id: number): Promise<User | null>;
	create(data: NewUser): Promise<PublicUser>;
	createFromPending(data: {
		email: string;
		passwordHash: string;
		name: string;
		pendingId: number;
	}): Promise<PublicUser>;
}
