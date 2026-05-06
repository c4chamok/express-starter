import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { env } from "../config/env";



export const auth = betterAuth({
	baseURL: `http://${env.ip}:${env.PORT}`,
    database: prismaAdapter(prisma, {
		provider: "postgresql", // or "postgresql", "mysql"
	}),
	trustedOrigins: [
    "http://localhost:5173",
    "http://192.168.56.1:5800",
  ],
    // add credentials provider for email/password authentication
    emailAndPassword: {
		enabled: true,
		minPasswordLength: 6,
		maxPasswordLength: 128,
		// Optional: Require email verification before login
		requireEmailVerification: false,
		// Optional: Send password reset emails
		sendResetPassword: async ({ user, url, token }, request) => {
			// Implement your email sending logic
			console.log(`Reset password link for ${user.email}: ${url}`);
		},
	},
	// Optional: Enable email verification
	emailVerification: {
		sendVerificationEmail: async ({ user, url, token }, request) => {
			// Implement your email sending logic
			console.log(`Verification link for ${user.email}: ${url}`);
		},
	},
});