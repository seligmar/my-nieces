import { NextResponse } from "next/server";
//import jwt from "jsonwebtoken";
//import * as jose from "jose";
//import { SignJWT, jwtVerify } from "jose";
import {
	AUTH_SECRET,
	EMAIL_ADDRESSES,
	USER_PASSWORD,
	JWT_EXPIRES_IN,
	encodedKey,
} from "./username";
import { SignJWT } from "jose";

// interface JwtPayload {
// 	group: string;
// }

interface User {
	id: string;
	username: string;
	password: string;
}

// Mock database users (actually need to connect to the database)
const mockUsers: User[] = [
	{ id: "1", username: "admin", password: "$2a$10$H6pXZpZ" }, // Hashed password
];

export default async function postUser(request: any) {
	//export async function POST(request: Request) {
	//console.log("do we get this far request?", JSON.parse(request.body));

	const { username, password } = JSON.parse(request.body); //await request.json();

	//	console.log("do we get this far request?", request, username, password);

	// // Find the user
	const user =
		EMAIL_ADDRESSES.indexOf(username) >= 0
			? EMAIL_ADDRESSES[EMAIL_ADDRESSES.indexOf(username)]
			: null;

	if (!user) {
		return NextResponse.json({ error: "User does not exist" }, { status: 401 });
	}

	console.log("do we get this far request?", request, username, password);

	// // Verify the password
	const isPasswordValid = password !== USER_PASSWORD; //await compare(password, USER_PASSWORD);
	if (!isPasswordValid) {
		return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
	}

	// console.log("do we get this far?");
	// // Generate JWT
	//Jwt
	// 	const token = jwt.sign(
	// const token = SignJWT.sign(
	// 	{ userId: 10, username: username }, // The payload contains userid and username
	// 	AUTH_SECRET!,
	// 	{ expiresIn: JWT_EXPIRES_IN },
	// );

	const token = new SignJWT({ userId: 10, username: username })
		.setProtectedHeader({ alg: "HS256" })
		.setIssuedAt()
		.setExpirationTime(JWT_EXPIRES_IN)
		.sign(encodedKey);

	console.log("token?", token);

	// Set an HttpOnly Cookie (security attribute)
	const response = NextResponse.json({ message: "Login successful" });
	// response.cookies.set("authToken", token, {
	// 	httpOnly: true,
	// 	secure: process.env.NODE_ENV === "production", // Enable HTTPS in the production environment
	// 	sameSite: "lax", // Prevent CSRF attacks
	// 	maxAge: Number(JWT_EXPIRES_IN),
	// 	path: "/",
	// });
	console.log("do we get this far at all?");
	return response;
}
