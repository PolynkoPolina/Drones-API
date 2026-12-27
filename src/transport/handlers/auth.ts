import type { RequestHandler } from "express";
import type { AuthService } from "../../services/auth/auth.types.js";
import { UnauthorizedError } from "../../shared/errors/errors.js";
import {
	clearAuthCookies,
	readRefreshToken,
	setAuthCookies,
} from "../cookies/auth-cookies.js";
import type { LoginRequest, RegisterRequest } from "../dto/auth/request.js";
import type { AuthUserResponse } from "../dto/auth/response.js";
import type { MessageResponse, NoParams } from "../dto/common.js";

export interface AuthHandlers {
		register: RequestHandler<
			NoParams,
			MessageResponse | AuthUserResponse,
			RegisterRequest
		>;
		login: RequestHandler<NoParams, { user: AuthUserResponse }, LoginRequest>;
		refresh: RequestHandler<NoParams, MessageResponse>;
		me: RequestHandler<NoParams, AuthUserResponse>;
		logout: RequestHandler<NoParams, MessageResponse>;
	}

export function createAuthHandlers(service: AuthService): AuthHandlers {
	return {
		async register(req, res) {
			const result = await service.register(req.body);
			setAuthCookies(res, result);
			res.status(201).json({ message: 'Successfully registered' });
		},
		async login(req, res) {
			const result = await service.login(req.body);
			setAuthCookies(res, result.tokens);
			res.status(200).json({ user: result.user });
		},
		async refresh(req, res) {
			const token = readRefreshToken(req);
			if (!token) throw new UnauthorizedError();
			const tokens = await service.refresh(token);
			setAuthCookies(res, tokens);
			res.status(200).json({ message: "Tokens updated" });
		},
		async me(_req, res) {
			const userId = res.locals.userId;
			if (userId === undefined) throw new UnauthorizedError();
			const user = await service.me(userId);
			res.status(200).json(user);
		},
		async logout(req, res) {
			await service.logout(readRefreshToken(req));
			clearAuthCookies(res);
			res.status(200).json({ message: "Successfully logged out" });
		},
	};
}