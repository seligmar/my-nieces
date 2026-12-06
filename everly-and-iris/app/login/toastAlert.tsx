"use client";
import { useState } from "react";
import "./toast-alert.css";
import { redirect } from "next/navigation";

export default function ToastAlert(
	{
		// closeToast,
		// open,
		// status,
	}: {
		closeToast: () => void;
		open: boolean;
		status: string | undefined;
	},
) {
	const [open, openToast] = useState<boolean>(false);
	const [status, setStatus] = useState<string | undefined>(undefined);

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

	const class1 = "toast-alert";
	const class2 = open ? "show" : "hide";
	const class3 = status;

	const successMessage = "Welcome! <3";
	const failureMessage = "Please contact Aunt Mimi <3";

	return (
		<div
			id="alert"
			className={class1 + " " + class2 + " " + class3}>
			{status === "success" ? successMessage : failureMessage}
			<button
				className="close-alert-button"
				onClick={() => closeToast()}>
				X
			</button>
		</div>
	);
}
