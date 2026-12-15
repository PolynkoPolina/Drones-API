import type { UserPending } from "./entity";

export interface NewUserPending {
    email: string;
    passwordHash: string;
	verificationJti: string;
	expiresAt: Date;
}

export interface PendingRepository{
    create(data: NewUserPending): Promise<UserPending>;
	update(id: number, verificationJti: string): Promise<void>;
    delete(id: number): Promise<void>
}