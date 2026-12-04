import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { EMAIL_ADDRESSES, password } from "./app/login/username";

async function getUser(email: string): Promise<User | undefined> {
	const userIndex = EMAIL_ADDRESSES.indexOf(email.toLowerCase());
	if (!userIndex) {
		new Error("Failed to fetch user.");
		console.error("Failed to fetch user:");
		return;
	} else return EMAIL_ADDRESSES[userIndex];
}

export const { auth, signIn, signOut } = NextAuth({
	...authConfig,
	providers: [
		Credentials({
			async authorize(credentials) {
				const parsedCredentials = z
					.object({ email: z.string().email(), password: z.string().min(6) })
					.safeParse(credentials);

				if (parsedCredentials.success) {
					const { email, password } = parsedCredentials.data;
					const user = await getUser(email);
					if (!user) return null;
				}
			},
		}),
	],
});
