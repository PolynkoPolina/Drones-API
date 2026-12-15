import { type RequestHandler, Router } from "express"
import type { AuthHandlers } from "../handlers/auth"
import { validate } from "../middlewares/validate"
import { registerSchema, loginSchema } from "../dto/auth/request"

export function createAuthRouter(handler:AuthHandlers, requireAuth:RequestHandler) {
    const router = Router()
    router.post(
        '/register', validate({body: registerSchema}), handler.register
    )
    router.post("/login", validate({ body: loginSchema }), handler.login)
	router.post("/refresh", handler.refresh)
	router.get("/me", requireAuth, handler.me)
	router.post("/logout", handler.logout)
	return router
}
