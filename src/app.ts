import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { globalErrorHandler, validate } from "./common/middlewares";
import customMorgan from "./utils/customMorgan";
import { sendResponse } from "./utils/response";
import * as z from "zod";
import { prisma } from "./libs/prisma";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { auth } from "./libs/auth";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // Replace with your frontend's origin
    methods: ["GET", "POST", "PUT", "DELETE"], // Specify allowed HTTP methods
    credentials: true, // Allow credentials (cookies, authorization headers, etc.)
  })
);
app.use(helmet());
app.use(customMorgan);

// Mount Better Auth handler BEFORE express.json()
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.get("/", (req, res) => {
    sendResponse(res, {
        myNum: Math.random(),
    }, "Welcome to the API");
});

// Protected route example
app.get("/api/me", async (req, res) => {
	const session = await auth.api.getSession({
		headers: fromNodeHeaders(req.headers),
	});
	if (!session) {
		return res.status(401).json({ error: "Unauthorized" });
	}
	return res.json(session.user);
});

app.post("/api/test", (req, res) => {
    const schema = z.object({
        email: z.string(),
        password: z.string(),
    });
    const { email, password } = schema.parse(req.body);
    sendResponse(res, {
        email, password,
    }, "Welcome to the API");
});

app.get("/api/users", async (req, res) => {
    const users = await prisma.user.findMany();
    sendResponse(res, {
        users,
    }, "Welcome to the API");
});

app.use(globalErrorHandler);

export default app;