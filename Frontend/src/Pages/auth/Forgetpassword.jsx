import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProps } from "../../components/PropsProvider";
import Alert from "../../components/Alert";
import axios from "axios";
import Loader from "../../components/Loader";

function Forgetpassword() {
	const navigate = useNavigate();
	const { user, isLoading } = useProps();

	useEffect(() => {
		if (user) {
			navigate("/");
		}
	}, [navigate, user]);

	const handleSubmit = async (event) => {
		event.preventDefault();
		const submitButton = event.currentTarget.querySelector(
			'button[type="submit"]',
		);
		submitButton.disabled = true;

		const email = event.target["email"].value.trim();

		if (!email) {
			Alert("warning", "please enter your email");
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
				data: { redirectUrl, message },
			} = await axios.post(
				`${import.meta.env.VITE_BACKEND_URL}/api/users/forgetpassword`,
				{ email },
			);
			navigate(redirectUrl, { state: { message: message } });
		} catch (err) {
			Alert("error", err.response?.data?.message);
		}

		submitButton.disabled = false;
		event.target.reset();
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
						Account recovery
					</p>
					<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text) sm:text-5xl">
						Forgot password?
					</h1>
					<p className="mb-8 mt-3 font-Plus-Jakarta-Sans text-base leading-7 text-(--secondary-text)">
						Enter your email address and we’ll send
						instructions to help you regain access.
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
								autoComplete="email"
								className="h-13 w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 font-Plus-Jakarta-Sans text-base text-(--primary-text) outline-none transition placeholder:text-(--tertiary-color)/70 focus:border-(--primary-color) focus:ring-2 focus:ring-(--primary-color)/20"
							/>
						</div>
						<button
							type="submit"
							className="h-13 w-full rounded-xl bg-(--primary-color) font-Plus-Jakarta-Sans text-base font-bold capitalize text-(--black-color) shadow-[0_12px_30px_rgba(81,194,6,0.12)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
						>
							Send reset link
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
				<div className="absolute inset-0 bg-[url(/public4.png)] bg-cover bg-center"></div>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,27,27,0.16),rgba(24,27,27,0.02)_50%,rgba(24,27,27,0.10))]"></div>
				<div className="absolute bottom-8 left-8 right-8 border border-white/20 bg-(--black-color)/55 px-6 py-5 backdrop-blur-md">
					<p className="font-Playfair text-2xl font-semibold text-white">
						Get back to finding home.
					</p>
					<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-white/75">
						Secure recovery, without losing your place.
					</p>
				</div>
			</div>
		</section>
	);
}

export default Forgetpassword;
