export interface User {
	id: number;
	email: string;
	passwordHash: string;
	name: string;
}



export type PublicUser = Pick<User, "id" | "name" | "email">;