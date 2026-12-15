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

export function createAuthModule(db: PostgresClient<Contract>, config: Config) {
	const tokens = createTokenService(config.jwt);
	const service = createAuthService({
		users: createUserRepository(db),
		sessions: createRefreshSessionRepository(db),
		passwords: createPasswordHasher(config.passwordPepper),
		tokens,
		refreshTime: config.jwt.refreshTime,
	});
	const requireAuth = createRequireAuth(tokens);
	return createAuthRouter(createAuthHandlers(service), requireAuth);
}