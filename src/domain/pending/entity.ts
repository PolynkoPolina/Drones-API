export interface UserPending {
	id: number;
	email: string;
	passwordHash: string;
	verificationJti: string;
	expiresAt: Date;
}