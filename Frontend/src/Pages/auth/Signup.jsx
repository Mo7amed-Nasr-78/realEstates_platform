import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Loader from "../../components/Loader";
import { useProps } from "../../components/PropsProvider";
import Alert from "../../components/Alert";
import axios from "axios";
import { FacebookProvider, Login } from "react-facebook";

function Signup() {
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();
	const { user, isLoading } = useProps();

	// role extracting
	const [searchParams] = useSearchParams();
	const role = searchParams.get("role");
	const hasRole = searchParams.has("role");

	useEffect(() => {
		if (user) {
			navigate("/");
		}

		if (!hasRole || !role) {
			navigate("/role");
		}
	}, [hasRole, navigate, role, user]);

	const handleSubmit = async (event) => {
		event.preventDefault();
		const submitButton = event.currentTarget.querySelector(
			'button[type="submit"]',
		);
		submitButton.disabled = true;

		const name = event.target["name"].value.trim();
		const email = event.target["email"].value.trim();
		const password = event.target["password"].value.trim();

		if (!name || !email || !password) {
			Alert("warning", "please enter all fields first");
			submitButton.disabled = false;
			event.target.reset();
			return false;
		}

		if (
			!/^[a-zA-Z0-9._]+@(gmail|outlook|hotmail|live|yahoo|icloud|me)\.com$/.test(
				email,
			)
		) {
			Alert("warning", "please enter valid email");
			submitButton.disabled = false;
			event.target.reset();
			return false;
		}

		try {
			const {
				data: { message },
			} = await axios.post(
				`${import.meta.env.VITE_BACKEND_URL}/api/users/signup/?role=${searchParams.get("role")}`,
				{ name, email, password },
			);
			navigate("/signin", { state: { message } });
		} catch (err) {
			Alert("error", err.response?.data?.message);
		}
		submitButton.disabled = false;
		event.target.reset();
	};

	const handleFacebookLogIn = async (response) => {
		if (!response.authResponse) return;
		try {
			await axios.post(
				`${import.meta.env.VITE_BACKEND_URL}/auth/facebook/callback`,
				{
					facebookId: response.authResponse.userID,
					accessToken: response.authResponse.accessToken,
				},
			);
		} catch (err) {
			console.log(err);
		}
	};

	if (isLoading) return <Loader />;

	return (
		<section className="min-h-screen w-full bg-(--bg-color) lg:grid lg:grid-cols-[minmax(420px,46%)_minmax(0,54%)]">
			<div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">
				<div className="w-full max-w-[480px]">
					<p className="mb-2 font-Plus-Jakarta-Sans text-sm font-semibold uppercase text-(--primary-color)">
						Join Real Estates
					</p>
					<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text) sm:text-5xl">
						Create account
					</h1>
					<p className="mb-7 mt-3 font-Plus-Jakarta-Sans text-base leading-7 text-(--secondary-text)">
						Set up your profile to save homes and manage
						listings.
					</p>

					<form
						onSubmit={handleSubmit}
						className="space-y-4"
					>
						<div>
							<label
								htmlFor="name"
								className="mb-2 block font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)"
							>
								Full name
							</label>
							<input
								type="text"
								name="name"
								id="name"
								placeholder="Enter your name"
								autoComplete="name"
								className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
							/>
						</div>
						<div>
							<label
								htmlFor="email"
								className="mb-2 block font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)"
							>
								Email address
							</label>
							<input
								type="email"
								name="email"
								id="email"
								placeholder="you@example.com"
								autoComplete="email"
								className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
							/>
						</div>
						<div>
							<label
								htmlFor="password"
								className="mb-2 block font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)"
							>
								Password
							</label>
							<div className="relative">
								<input
									type={
										showPassword
											? "text"
											: "password"
									}
									name="password"
									id="password"
									placeholder="Create a password"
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
						<button
							type="submit"
							className="h-13 w-full rounded-xl bg-(--primary-color) font-Plus-Jakarta-Sans text-base font-bold capitalize text-(--black-color) shadow-[0_12px_30px_rgba(81,194,6,0.12)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
						>
							Create account
						</button>
					</form>

					<p className="mt-5 text-center font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
						Already have an account?{" "}
						<Link
							to="/signin"
							className="font-semibold text-(--primary-color)"
						>
							Sign in
						</Link>
					</p>

					<div className="my-6 flex items-center gap-4">
						<span className="h-px flex-1 bg-white/10"></span>
						<span className="font-Plus-Jakarta-Sans text-xs font-medium uppercase text-(--secondary-text)">
							Or continue with
						</span>
						<span className="h-px flex-1 bg-white/10"></span>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<a
							href={`${import.meta.env.VITE_BACKEND_URL}/auth/google/?role=${role}`}
							className="h-13 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.055] font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-text) transition hover:border-white/20 hover:bg-white/[0.08]"
						>
							<img
								src="/google.svg"
								alt=""
								className="h-5 w-5"
							/>{" "}
							Google
						</a>
						<FacebookProvider
							appId={
								import.meta.env
									.VITE_FACEBOOK_APP_ID
							}
						>
							<Login
								scope={[
									"public_profile",
									"email",
								]}
								onSuccess={handleFacebookLogIn}
								onError={(err) =>
									console.error(err)
								}
								className="h-13 w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.055] font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-text) transition hover:border-white/20 hover:bg-white/[0.08]"
							>
								<img
									src="/facebook.svg"
									alt=""
									className="h-5 w-5"
								/>{" "}
								Facebook
							</Login>
						</FacebookProvider>
					</div>
				</div>
			</div>

			<div className="relative hidden min-h-screen overflow-hidden lg:block">
				<div className="absolute inset-0 bg-[url(/public2.png)] bg-cover bg-center"></div>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,27,27,0.16),rgba(24,27,27,0.02)_50%,rgba(24,27,27,0.10))]"></div>
				<div className="absolute bottom-8 left-8 right-8 border border-white/20 bg-(--black-color)/55 px-6 py-5 backdrop-blur-md">
					<p className="font-Playfair text-2xl font-semibold text-white">
						Your next chapter starts here.
					</p>
					<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-white/75">
						Discover properties designed for the life
						you want.
					</p>
				</div>
			</div>
		</section>
	);
}

export default Signup;
