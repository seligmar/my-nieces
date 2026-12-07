import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { compare } from "bcryptjs";
//import { User } from "@/types/user"; // Custom user type
import { AUTH_SECRET, JWT_EXPIRES_IN, encodedKey } from "./username";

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
	const user = mockUsers.find((u) => u.username === username);
	if (!user) {
		return NextResponse.json({ error: "User does not exist" }, { status: 401 });
	}

	console.log("do we get this far request?", request, username, password);

	// // Verify the password
	// const isPasswordValid = await compare(password, user.password);
	// if (!isPasswordValid) {
	// 	return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
	// }

	// console.log("do we get this far?");
	// // Generate JWT
	// const token = jwt.sign(
	// 	{ userId: user.id, username: user.username }, // The payload contains userid and username
	// 	AUTH_SECRET!,
	// 	{ expiresIn: JWT_EXPIRES_IN },
	// );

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
