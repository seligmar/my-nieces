import type { NextAuthConfig } from "next-auth";

export const authConfig = {
	pages: {
		signIn: "/login",
	},
	callbacks: {
		authorized({ auth, request: { nextUrl } }) {
			const isLoggedIn = !!auth?.user;
			const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
			if (isOnDashboard) {
				if (isLoggedIn) return true;
				return false; // Redirect unauthenticated users to login page
			} else if (isLoggedIn) {
				return Response.redirect(new URL("/dashboard", nextUrl));
			}
			return true;
		},
	},
	providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;

// pages/api/auth/[...nextauth].js
// import NextAuth fr om "next-auth";
// import AppleProvider from "next-auth/providers/apple";
// import GoogleProvider from "next-auth/providers/google";
// import EmailProvider from "next-auth/providers/email";

// export default NextAuth({
// 	secret: process.env.SECRET,
// 	providers: [
// 		// OAuth authentication providers
// 		AppleProvider({
// 			clientId: process.env.APPLE_ID,
// 			clientSecret: process.env.APPLE_SECRET,
// 		}),
// 		GoogleProvider({
// 			clientId: process.env.GOOGLE_ID,
// 			clientSecret: process.env.GOOGLE_SECRET,
// 		}),
// 		// Sign in with passwordless email link
// 		EmailProvider({
// 			server: process.env.MAIL_SERVER,
// 			from: "<no-reply@example.com>",
// 		}),
// 	],
// });
