//"use client";
//import { useRouter } from "next/navigation";
//import { useState } from "react";
import { Suspense } from "react";
import Image from "next/image";
import LoginForm from "./loginForm";
import ToastAlert from "./toastAlert";
import { username, password, EMAIL_ADDRESSES } from "./username";
import "./login.css";
import { encrypt } from "../lib/session";
import { redirect } from "next/navigation";

export default function LoginPage() {
	//const router = useRouter();
	// const [open, openToast] = useState<boolean>(false);
	// const [status, setStatus] = useState<string | undefined>(undefined);

	function onSubmit(e: any) {
		encrypt(e.target);
		//return;
		e.preventDefault();
		const form = e.target;
		const username1 = e.target["username"].value;
		console.log(username1);
		const user =
			EMAIL_ADDRESSES.indexOf(username1) >= 0
				? EMAIL_ADDRESSES[EMAIL_ADDRESSES.indexOf(username1)]
				: null;
		const password1 = e.target["password"].value;
		if (!user || password1 !== password) {
			//	failToastAlert();
		} else {
			//	successToastAlert();
		}
		form.reset();
	}

	// function successToastAlert() {
	// 	openToast(true);
	// 	setStatus("failure");
	// 	setTimeout(function () {
	// 		closeToast();
	// 	}, 7000);
	// }

	// function failToastAlert() {
	// 	openToast(true);
	// 	setStatus("success");
	// 	setTimeout(function () {
	// 		closeToast();
	// 		redirect("/home");
	// 		//	router.push("/home");
	// 	}, 7000);
	// }

	// function closeToast() {
	// 	setStatus(undefined);
	// 	openToast(false);
	// }

	return (
		<div className="almond-blossom login-background">
			{/* <ToastAlert 
			//	closeToast={closeToast}
			//		open={open}
			//	status={status}
		//	/>*/}
			<Image
				// src='https://seligmar.github.io/robert-a-selig/route-map-vertical.jpg'
				src={"/blossoms.png"}
				alt={"Almond Blossom, February 1890. Van Gogh Museum, Amsterdam"}
				className="blossoms-image"
				layout="fill"
				objectFit="contain"
			/>
			<Suspense>
				<LoginForm onSubmit={onSubmit} />
			</Suspense>
		</div>
	);
}
