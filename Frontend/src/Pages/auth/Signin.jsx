import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useProps } from "../../components/PropsProvider";
import Alert from "../../components/Alert";
import Loader from "../../components/Loader";
import { FacebookProvider, Login } from "react-facebook";
import { setAccessToken } from "../../../utils/axiosInstance";

function Signin() {
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();
	const location = useLocation();
	const { user, setUser, isLoading } = useProps();

	useEffect(() => {
		if (user) {
			navigate("/");
		}
	}, [navigate, user]);

	useEffect(() => {
		if (location.state?.message) {
			Alert("success", location.state.message);
		}
	}, [location.state]);

	const handleSubmit = async (event) => {
		event.preventDefault();
		event.target.lastChild.disabled = true;

		const email = event.target["email"].value.trim();
		const password = event.target["password"].value.trim();

		if (!email || !password) {
			Alert("warning", "please enter all fields first");
			event.target.lastChild.disabled = false;
			event.target.reset();
			return false;
		}

		if (
			!/^[a-zA-Z0-9._]+@(gmail|outlook|hotmail|live|yahoo|icloud|me)\.com$/.test(
				email,
			)
		) {
			Alert("warning", "Please enter valid email");
			event.target.lastChild.disabled = false;
			event.target.reset();
			return false;
		}

		try {
			const user = await axios
				.post(
					`${import.meta.env.VITE_BACKEND_URL}/api/users/signin`,
					{
						email,
						password,
					},
					{
						withCredentials: true,
					},
				)
				.then(async (res) => {
					setAccessToken(res.data.accessToken);
					const {
						data: { user },
					} = await axios.get(
						`${import.meta.env.VITE_BACKEND_URL}/api/users/current`,
						{
							headers: {
								Authorization: `Bearer ${res.data.accessToken}`,
							},
						},
					);
					return user;
				});

			setUser(user);
			setTimeout(() => {
				navigate("/", { replace: true });
			}, 1500);
		} catch (err) {
			if (err.response) {
				Alert("error", err.response.data.message);
			} else {
				Alert("error", err.message);
			}
		}

		event.target.lastChild.disabled = false;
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
						Welcome back
					</p>
					<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text) sm:text-5xl">
						Sign in
					</h1>
					<p className="mb-8 mt-3 font-Plus-Jakarta-Sans text-base leading-7 text-(--secondary-text)">
						Continue your journey toward finding the
						perfect home.
					</p>
					<form
						onSubmit={handleSubmit}
						className="space-y-5"
					>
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
								className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
								autoComplete="email"
							/>
						</div>
						<div>
							<div className="mb-2 flex items-center justify-between">
								<label
									htmlFor="password"
									className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)"
								>
									Password
								</label>
								<Link
									to="/forgetpassword"
									className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-color)"
								>
									Forgot password?
								</Link>
							</div>
							<div className="relative">
								<input
									type={
										showPassword
											? "text"
											: "password"
									}
									name="password"
									id="password"
									placeholder="Enter your password"
									className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 pr-16 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
									autoComplete="current-password"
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
							Sign in
						</button>
					</form>
					<p className="mt-6 text-center font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
						New to Real Estates?{" "}
						<Link
							to="/role"
							className="font-semibold text-(--primary-color)"
						>
							Create an account
						</Link>
					</p>
					<div className="my-7 flex items-center gap-4">
						<span className="h-px flex-1 bg-white/10"></span>
						<span className="font-Plus-Jakarta-Sans text-xs font-medium uppercase text-(--secondary-text)">
							Or continue with
						</span>
						<span className="h-px flex-1 bg-white/10"></span>
					</div>
					<div className="grid grid-cols-2 gap-3">
						<a
							href={`${import.meta.env.VITE_BACKEND_URL}/auth/google`}
							className="h-13 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.055] font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-text) transition hover:border-white/20 hover:bg-white/[0.08]"
						>
							<img
								src="/google.svg"
								alt=""
								className="h-5 w-5"
							/>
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
								/>
								Facebook
							</Login>
						</FacebookProvider>
					</div>
				</div>
			</div>

			<div className="relative hidden min-h-screen overflow-hidden lg:block">
				<div className="absolute inset-0 bg-[url(/public1.png)] bg-cover bg-center"></div>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,27,27,0.18),rgba(24,27,27,0.02)_45%,rgba(24,27,27,0.12))]"></div>
				<div className="absolute bottom-8 left-8 right-8 border border-white/20 bg-(--black-color)/55 px-6 py-5 backdrop-blur-md">
					<p className="font-Playfair text-2xl font-semibold text-white">
						Find a place that feels like yours.
					</p>
					<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-white/75">
						Explore exceptional homes in exceptional
						locations.
					</p>
				</div>
			</div>
		</section>
	);
}

export default Signin;
