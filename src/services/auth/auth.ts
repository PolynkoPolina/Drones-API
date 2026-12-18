import { UnauthorizedError } from "../../shared/errors/errors";
import type { AuthService, AuthServiceDeps } from "./auth.types";

export function createAuthService({
	users: userRepository,
	passwords: passwordHasher,
	tokens: tokenService,
	sessions: refreshSessionRepository,
	emailVerify: emailVerifier,
	refreshTime,
}: AuthServiceDeps): AuthService {
	return {
		async login(input) {
			const email = input.email.trim().toLowerCase();
			const user = await userRepository.getByEmail(email);

			if (!user) throw new Error("USER_NOT_FOUND");
			if (!(await passwordHasher.verify(user.passwordHash, input.password)))
				throw new Error("WRONG_PASSWORD");

			const refreshToken = tokenService.signRefresh(user.id);
			const hashRefreshToken = tokenService.hash(refreshToken);

			await refreshSessionRepository.create({
				tokenHash: hashRefreshToken,
				userId: user.id,
				expiresAt: new Date(Date.now() + refreshTime),
			});

			return {
				user: { id: user.id, email: user.email },
				tokens: {
					accessToken: tokenService.signAccess(user.id),
					refreshToken: refreshToken,
				},
			};
		},
		async register(input) {
			const passwordHash = await passwordHasher.hash(input.password);
			const email = input.email.trim().toLowerCase();
			await emailVerifier.sendEmail({
				pending: {
					email: email,
					passwordHash: passwordHash,
				},
				mail: {
					to: email,
					subject: "Confirm email",
				},
			});
		},
		async refresh(token) {
			const userId = tokenService.verifyRefresh(token);
			const oldRefreshHash = tokenService.hash(token);
			const getByHash =
				await refreshSessionRepository.getByHash(oldRefreshHash);
			if (
				!getByHash ||
				getByHash.userId !== userId ||
				getByHash.expiresAt < new Date()
			) {
				throw new UnauthorizedError("Invalid credentials");
			}
			const user = await userRepository.getById(userId);
			if (!user) throw new UnauthorizedError("Invalid credentials");
			const newRefreshToken = tokenService.signRefresh(userId);
			await refreshSessionRepository.rotate({
				oldHash: oldRefreshHash,
				newHash: tokenService.hash(newRefreshToken),
				expiresAt: new Date(Date.now() + refreshTime),
			});
			return {
				accessToken: tokenService.signAccess(user.id),
				refreshToken: newRefreshToken,
			};
		},
		async me(id) {
			const user = await userRepository.getById(id);
			if (!user) throw new UnauthorizedError("Invalid credentials");
			const { passwordHash, ...publicUser } = user;
			return publicUser;
		},
		async logout(token) {
			if (!token) return;
			const hash = tokenService.hash(token);
			await refreshSessionRepository.deleteByHash(hash);
			return;
		},
	};
}
