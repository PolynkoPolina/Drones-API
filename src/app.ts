import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { CONFIG } from "./config.js";
import { errorHandler } from "./transport/middlewares/error-handler.js";
import { createDb } from "./prisma/db.js";


const db = createDb(CONFIG.databaseUrl);
const app = express();

app.use(cors({ origin: CONFIG.corsOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());



app.use(errorHandler);

app.listen(CONFIG.port, () => {
	console.log(`API listening on ${CONFIG.port}`);
});