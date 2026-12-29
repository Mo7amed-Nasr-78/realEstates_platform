import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PiUserLight } from "react-icons/pi";
import { useProps } from "../../components/PropsProvider";

function Role() {
	const { user } = useProps();
	const navigate = useNavigate();
	const [active, setActive] = useState("");

	useEffect(() => {
		if (user) {
			navigate("/");
		}
	}, [navigate, user]);

	const handleSubmit = (event) => {
		event.preventDefault();
		if (!active) return;
		navigate(`/signup/?role=${active}`);
	};

	const handleChange = (event) => {
		setActive(event.target.value);
	};

	return (
		<section className="min-h-screen w-full bg-(--bg-color) lg:grid lg:grid-cols-[minmax(420px,46%)_minmax(0,54%)]">
			<div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">
				<div className="w-full max-w-[480px]">
					<p className="mb-2 font-Plus-Jakarta-Sans text-sm font-semibold uppercase text-(--primary-color)">
						Create an account
					</p>
					<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text) sm:text-5xl">
						Choose your role
					</h1>
					<p className="mb-8 mt-3 font-Plus-Jakarta-Sans text-base leading-7 text-(--secondary-text)">
						Choose how you want to use Real Estates.
					</p>

					<form onSubmit={handleSubmit}>
						<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
							<label
								htmlFor="finder"
								className="relative flex min-h-32 cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-white/[0.055] p-5 transition duration-300 hover:border-white/25 has-[input:checked]:border-(--primary-color) has-[input:checked]:bg-(--primary-color)/10 sm:min-h-52 sm:flex-col sm:items-start sm:justify-between"
							>
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-(--primary-color)/15">
									<PiUserLight className="text-2xl text-(--primary-color)" />
								</div>
								<div>
									<h2 className="font-Plus-Jakarta-Sans text-lg font-semibold text-(--primary-text)">
										Property finder
									</h2>
									<p className="mt-1 font-Plus-Jakarta-Sans text-sm leading-5 text-(--secondary-text)">
										Discover and save
										properties.
									</p>
								</div>
								<input
									onChange={handleChange}
									type="radio"
									name="role"
									id="finder"
									value="finder"
									className="peer absolute right-4 top-4 h-4 w-4 accent-(--primary-color)"
								/>
							</label>

							<label
								htmlFor="agent"
								className="relative flex min-h-32 cursor-pointer items-center gap-4 rounded-xl border border-white/10 bg-white/[0.055] p-5 transition duration-300 hover:border-white/25 has-[input:checked]:border-(--primary-color) has-[input:checked]:bg-(--primary-color)/10 sm:min-h-52 sm:flex-col sm:items-start sm:justify-between"
							>
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-(--primary-color)/15">
									<PiUserLight className="text-2xl text-(--primary-color)" />
								</div>
								<div>
									<h2 className="font-Plus-Jakarta-Sans text-lg font-semibold text-(--primary-text)">
										Property agent
									</h2>
									<p className="mt-1 font-Plus-Jakarta-Sans text-sm leading-5 text-(--secondary-text)">
										List and manage
										properties.
									</p>
								</div>
								<input
									onChange={handleChange}
									type="radio"
									name="role"
									id="agent"
									value="agent"
									className="peer absolute right-4 top-4 h-4 w-4 accent-(--primary-color)"
								/>
							</label>
						</div>

						<button
							type="submit"
							disabled={!active}
							className="mt-6 h-13 w-full rounded-xl bg-(--primary-color) font-Plus-Jakarta-Sans text-base font-bold capitalize text-(--black-color) shadow-[0_12px_30px_rgba(81,194,6,0.12)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
						>
							Continue
						</button>
					</form>

					<p className="mt-6 text-center font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
						Already have an account?{" "}
						<Link
							to="/signin"
							className="font-semibold text-(--primary-color)"
						>
							Sign in
						</Link>
					</p>
				</div>
			</div>

			<div className="relative hidden min-h-screen overflow-hidden lg:block">
				<div className="absolute inset-0 bg-[url(/public4.png)] bg-cover bg-center"></div>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,27,27,0.16),rgba(24,27,27,0.02)_50%,rgba(24,27,27,0.10))]"></div>
				<div className="absolute bottom-8 left-8 right-8 border border-white/20 bg-(--black-color)/55 px-6 py-5 backdrop-blur-md">
					<p className="font-Playfair text-2xl font-semibold text-white">
						Start from the right place.
					</p>
					<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-white/75">
						One account, tailored to your real estate
						journey.
					</p>
				</div>
			</div>
		</section>
	);
}

export default Role;
