"use client";
import { useState } from "react";
import { Suspense } from "react";
import Image from "next/image";
import LoginForm from "./loginForm";
import ToastAlert from "./toastAlert";
import {
	username,
	password,
	EMAIL_ADDRESSES,
	AUTH_SECRET,
	encodedKey,
} from "./username";
import "./login.css";
import { redirect } from "next/navigation";
import postUser from "./routes";

const secretKey = process.env.SESSION_SECRET;

// https://dev.to/leapcell/implementing-jwt-middleware-in-nextjs-a-complete-guide-to-auth-1b2d

export default function LoginPage() {
	const [open, openToast] = useState<boolean>(false);
	const [status, setStatus] = useState<string | undefined>(undefined);

	async function onSubmit(e: any) {
		e.preventDefault();

		const form = e.target;
		const username1 = e.target["username"].value;
		console.log(username1);
		const user =
			EMAIL_ADDRESSES.indexOf(username1) >= 0
				? EMAIL_ADDRESSES[EMAIL_ADDRESSES.indexOf(username1)]
				: null;
		const password1 = e.target["password"].value;

		//	console.log(JSON.stringify({ username, password }));

		// http://localhost
		//const response = await fetch("../api/routes", {
		// const response = await fetch("/routes", {
		// 	method: "POST",
		// 	headers: {
		// 		"Content-Type": "application/json",
		// 		////	Accept: "application/json",
		// 	},
		// 	// 	body: JSON.stringify({ username, password }),
		// 	body: JSON.stringify({ username, password }),
		// });

		const response = await postUser({
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
			},
			// 	body: JSON.stringify({ username, password }),
			body: JSON.stringify({
				username: "admin",
				password: "$2a$10$H6pXZpZ",
			}),
		});

		//{ id: "1", username: "admin", password: "$2a$10$H6pXZpZ" }

		console.log("response this far on login page?", response);
		// if (response.ok) {
		// 	redirect("/home"); // Redirect after successful login
		// } else {
		// 	const data = await response.json();
		// 	console.log("response error?", data);
		// 	console.error(data.error);
		// }
		return;
		// const form = e.target;
		// const username1 = e.target["username"].value;
		// console.log(username1);
		// const user =
		// 	EMAIL_ADDRESSES.indexOf(username1) >= 0
		// 		? EMAIL_ADDRESSES[EMAIL_ADDRESSES.indexOf(username1)]
		// 		: null;
		// const password1 = e.target["password"].value;
		if (!user || password1 !== password) {
			failToastAlert();
		} else {
			successToastAlert();
		}
		form.reset();
	}

	function successToastAlert() {
		openToast(true);
		setStatus("failure");
		setTimeout(function () {
			closeToast();
		}, 7000);
	}

	function failToastAlert() {
		openToast(true);
		setStatus("success");
		setTimeout(function () {
			closeToast();
			redirect("/home");
			//	router.push("/home");
		}, 7000);
	}

	function closeToast() {
		setStatus(undefined);
		openToast(false);
	}

	return (
		<div className="almond-blossom login-background">
			<ToastAlert
				closeToast={closeToast}
				open={open}
				status={status}
			/>
			<Image
				// src='https://seligmar.github.io/robert-a-selig/route-map-vertical.jpg'
				src={"/blossoms.png"}
				alt={"Almond Blossom, February 1890. Van Gogh Museum, Amsterdam"}
				className="blossoms-image"
				layout="fill"
				objectFit="contain"
				loading="eager"
			/>
			<Suspense>
				<LoginForm onSubmit={onSubmit} />
			</Suspense>
		</div>
	);
}
