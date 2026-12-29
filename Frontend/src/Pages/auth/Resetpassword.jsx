import { useEffect, useState } from "react";
import {
	Link,
	useLocation,
	useNavigate,
	useSearchParams,
} from "react-router-dom";
import { useProps } from "../../components/PropsProvider";
import Alert from "../../components/Alert";
import axios from "axios";
import Loader from "../../components/Loader";

function Resetpassword() {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmation, setShowConfirmation] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const { user, isLoading } = useProps();

	// token extracting
	const [searchParams] = useSearchParams();
	const hasToken = searchParams.has("e");
	const token = searchParams.get("e");

	useEffect(() => {
		if (user) {
			navigate("/");
		}

		if (!hasToken || !token) {
			navigate("/");
		}
	}, [hasToken, navigate, token, user]);

	useEffect(() => {
		if (location.state?.message) {
			Alert("success", location.state.message);
		}
	}, [location.state]);

	const handleSubmit = async (event) => {
		event.preventDefault();
		const submitButton = event.currentTarget.querySelector(
			'button[type="submit"]',
		);
		submitButton.disabled = true;

		const newPass = event.target["newPass"].value;
		const confirmPass = event.target["confirmPass"].value;

		if (!newPass || !confirmPass) {
			Alert("warning", "please enter all fields first");
			submitButton.disabled = false;
			event.target.reset();
			return;
		}

		if (newPass !== confirmPass) {
			Alert("warning", "password isn't identical");
			submitButton.disabled = false;
			event.target.reset();
			return;
		}

		try {
			const {
				data: { redirectUrl, message },
			} = await axios.post(
				`${import.meta.env.VITE_BACKEND_URL}/api/users/resetpassword`,
				{ newPass, confirmPass, token },
			);
			navigate(redirectUrl, { state: { message } });
		} catch (err) {
			Alert("error", err.response?.data?.message);
		}

		event.target.reset();
		submitButton.disabled = false;
	};

	if (isLoading) return <Loader />;

	return (
		<section className="min-h-screen w-full bg-(--bg-color) lg:grid lg:grid-cols-[minmax(420px,46%)_minmax(0,54%)]">
			<div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">
				<div className="w-full max-w-[480px]">
					<Link
						to="/signin"
						className="mb-8 inline-flex items-center gap-2 font-Plus-Jakarta-Sans text-sm font-medium text-(--secondary-text) transition hover:text-(--primary-text)"
					>
						<span aria-hidden="true">←</span> Back to
						sign in
					</Link>

					<p className="mb-2 font-Plus-Jakarta-Sans text-sm font-semibold uppercase text-(--primary-color)">
						Security update
					</p>
					<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text) sm:text-5xl">
						Reset password
					</h1>
					<p className="mb-8 mt-3 font-Plus-Jakarta-Sans text-base leading-7 text-(--secondary-text)">
						Create a strong new password to secure your
						account.
					</p>

					<form
						onSubmit={handleSubmit}
						className="space-y-5"
					>
						<div>
							<label
								htmlFor="newPass"
								className="mb-2 block font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)"
							>
								New password
							</label>
							<div className="relative">
								<input
									type={
										showPassword
											? "text"
											: "password"
									}
									name="newPass"
									id="newPass"
									placeholder="Enter a new password"
									autoComplete="new-password"
									className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 pr-16 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
								/>
								<button
									type="button"
									onClick={() =>
										setShowPassword(
											(visible) =>
												!visible,
										)
									}
									className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 font-Plus-Jakarta-Sans text-xs font-semibold text-(--secondary-text)"
									aria-label={
										showPassword
											? "Hide password"
											: "Show password"
									}
								>
									{showPassword
										? "Hide"
										: "Show"}
								</button>
							</div>
						</div>

						<div>
							<label
								htmlFor="confirmPass"
								className="mb-2 block font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)"
							>
								Confirm password
							</label>
							<div className="relative">
								<input
									type={
										showConfirmation
											? "text"
											: "password"
									}
									name="confirmPass"
									id="confirmPass"
									placeholder="Confirm your password"
									autoComplete="new-password"
									className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 pr-16 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
								/>
								<button
									type="button"
									onClick={() =>
										setShowConfirmation(
											(visible) =>
												!visible,
										)
									}
									className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 font-Plus-Jakarta-Sans text-xs font-semibold text-(--secondary-text)"
									aria-label={
										showConfirmation
											? "Hide confirmation"
											: "Show confirmation"
									}
								>
									{showConfirmation
										? "Hide"
										: "Show"}
								</button>
							</div>
						</div>

						<button
							type="submit"
							className="h-13 w-full rounded-xl bg-(--primary-color) font-Plus-Jakarta-Sans text-base font-bold capitalize text-(--black-color) shadow-[0_12px_30px_rgba(81,194,6,0.12)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
						>
							Update password
						</button>
					</form>

					<p className="mt-6 text-center font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
						Need help?{" "}
						<Link
							to="/"
							className="font-semibold text-(--primary-color)"
						>
							Visit the help center
						</Link>
					</p>
				</div>
			</div>

			<div className="relative hidden min-h-screen overflow-hidden lg:block">
				<div className="absolute inset-0 bg-[url(/public3.png)] bg-cover bg-center"></div>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,27,27,0.16),rgba(24,27,27,0.02)_50%,rgba(24,27,27,0.10))]"></div>
				<div className="absolute bottom-8 left-8 right-8 border border-white/20 bg-(--black-color)/55 px-6 py-5 backdrop-blur-md">
					<p className="font-Playfair text-2xl font-semibold text-white">
						A secure return to home.
					</p>
					<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-white/75">
						Choose a strong password and continue your
						journey.
					</p>
				</div>
			</div>
		</section>
	);
}

export default Resetpassword;
