import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { CONFIG } from "./config.js";
import { errorHandler } from "./transport/middlewares/error-handler.js";
import { createDb } from "./prisma/db.js";
import { ROUTES } from "./shared/constants/routes.js";
import { createAuthModule } from "./modules/auth.js";


const db = createDb(CONFIG.databaseUrl);
const app = express();

app.use(cors({ origin: CONFIG.corsOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(ROUTES.AUTH, createAuthModule(db, CONFIG));


app.use(errorHandler);

app.listen(CONFIG.port, CONFIG.host, () => {
	console.log(`API listening on ${CONFIG.port}, host: ${CONFIG.host}`);
});