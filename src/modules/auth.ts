import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import { createPasswordHasher } from "../lib/password.js";
import { createTokenService } from "../lib/jwt.js";
import { createRefreshSessionRepository } from "../repositories/refresh-session.js";
import { createUserRepository } from "../repositories/user.js";
import { createAuthService } from "../services/auth/auth.js";
import { createAuthHandlers } from "../transport/handlers/auth.js";
import { createRequireAuth } from "../transport/middlewares/require-auth.js";
import { createAuthRouter } from "../transport/routers/auth.js";
import type { Contract } from "../prisma/contract.js";
import type { Config } from "../config.js";
import { createEmailVerifyService } from "../services/email-verify/emailVerify.js";
import { createEmailVerificationTokenService } from "../lib/jti.js";
import { createUserPendingRepository } from "../repositories/pending.js";
import { createEmailVerifyHandler } from "../transport/handlers/email-verify.js";
import { createMailer } from "../transport/dto/mailer.js";

export function createAuthModule(db: PostgresClient<Contract>, config: Config) {
	const tokens = createTokenService(config.jwt);
	const repository = createUserRepository(db)
	const emailVerifyService = createEmailVerifyService(
		repository,
		createEmailVerificationTokenService(config.jwt.verificationSecret, config),
		createUserPendingRepository(db),
		config,
		createMailer()
	);
	const service = createAuthService({
		users: repository,
		sessions: createRefreshSessionRepository(db),
		passwords: createPasswordHasher(config.passwordPepper),
		tokens: tokens,
		emailVerify: emailVerifyService,
		refreshTime: config.jwt.refreshTime,
	});
	const requireAuth = createRequireAuth(tokens);
	return createAuthRouter(createAuthHandlers(service), requireAuth, createEmailVerifyHandler(emailVerifyService));
}