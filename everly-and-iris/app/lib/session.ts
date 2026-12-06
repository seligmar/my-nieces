// import "server-only";
// //import * as jose from "jose";
// import { SignJWT, jwtVerify } from "jose";
// //import { jwtVerify, SignJWT } from "jose/dist/browser/jwt/verify";
// import { cookies } from "next/headers";
// import { redirect } from "next/navigation";
// // import { SignJWT } from "jose/jwt/sign";
// // import { jwtVerify } from "jose/jwt/verify";

// //import { decrypt } from "@/app/lib/session";

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

const express = require("express");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const app = express();
// export async function encrypt(payload: any) {
// 	console.log(secretKey, encodedKey);
// 	return new SignJWT(payload)
// 		.setProtectedHeader({ alg: "HS256" })
// 		.setIssuedAt()
// 		.setExpirationTime("7d")
// 		.sign(encodedKey);
// }

// export async function decrypt(session: string | undefined = "") {
// 	try {
// 		const { payload } = await jwtVerify(session, encodedKey, {
// 			algorithms: ["HS256"],
// 		});
// 		return payload;
// 	} catch (error) {
// 		console.log("Failed to verify session");
// 	}
// }

// export async function createSession(userId: string) {
// 	const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
// 	const session = await encrypt({ userId, expiresAt });
// 	const cookieStore = await cookies();
// 	cookieStore.set("session", session, {
// 		httpOnly: true,
// 		secure: true,
// 		expires: expiresAt,
// 		sameSite: "lax",
// 		path: "/",
// 	});
// 	//router.push("/home");
// }

// export async function updateSession() {
// 	const session = (await cookies()).get("session")?.value;
// 	const payload = await decrypt(session);
// 	if (!session || !payload) {
// 		return null;
// 	}
// }

// const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

// export async function deleteSession() {
// 	const cookieStore = await cookies();
// 	cookieStore.delete("session");
// }

// export async function logout() {
// 	await deleteSession();
// 	redirect("/login");
// }
