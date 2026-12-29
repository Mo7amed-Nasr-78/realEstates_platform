import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
	useNotifications,
	useNotificationActions,
} from "../../api/hooks/notifications/useNotifications";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import { useProps } from "../components/PropsProvider";

function Notifications() {
	const { isLoading, newNotification } = useProps();
	const {
		data,
		error,
		isLoading: loadingNotifications,
		mutate,
	} = useNotifications();
	const { readAll, clearAll } = useNotificationActions();

	const notifications = data?.allNotifications || [];
	const unreadNotifications = data?.unreadNotifications || [];

	useEffect(() => {
		if (error) {
			Alert(
				"error",
				error.response?.data?.message || error.message,
			);
		}
	}, [error]);

	useEffect(() => {
		if (!newNotification) return;
		mutate(
			(current) => ({
				allNotifications: [
					newNotification,
					...(current?.allNotifications || []),
				],
				unreadNotifications: [
					newNotification,
					...(current?.unreadNotifications || []),
				],
			}),
			false,
		);
	}, [mutate, newNotification]);

	const markAllAsRead = async () => {
		if (unreadNotifications.length < 1) return;

		try {
			await readAll();
			await mutate(
				(current) => ({
					allNotifications: (
						current?.allNotifications || []
					).map((notification) => ({
						...notification,
						read: true,
					})),
					unreadNotifications: [],
				}),
				false,
			);
		} catch (err) {
			Alert("error", err.response?.data?.message || err.message);
		}
	};

	const clearNotifications = async () => {
		if (notifications.length < 1) return;

		try {
			const { data: result } = await clearAll();
			await mutate(
				{ allNotifications: [], unreadNotifications: [] },
				false,
			);
			Alert("success", result.message);
		} catch (err) {
			Alert("error", err.response?.data?.message || err.message);
		}
	};

	if (isLoading || loadingNotifications) return <Loader />;

	return (
		<main className="min-h-screen bg-(--bg-color)">
			<Header />
			<section className="container mx-auto pb-24 pt-28 lg:pt-36">
				<div className="mb-6 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<p className="mb-2 font-Plus-Jakarta-Sans text-sm font-semibold uppercase text-(--primary-color)">
							Activity center
						</p>
						<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text)">
							Notifications
						</h1>
						<p className="mt-2 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
							{unreadNotifications.length} unread{" "}
							{unreadNotifications.length === 1
								? "notification"
								: "notifications"}
						</p>
					</div>

					<div className="flex items-center gap-3">
						<button
							type="button"
							onClick={markAllAsRead}
							disabled={
								unreadNotifications.length < 1
							}
							className="h-10 rounded-lg border border-(--primary-color)/40 px-4 font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-color) transition hover:bg-(--primary-color)/10 disabled:cursor-not-allowed disabled:opacity-40"
						>
							Mark all read
						</button>
						<button
							type="button"
							onClick={clearNotifications}
							disabled={notifications.length < 1}
							className="h-10 rounded-lg border border-white/10 px-4 font-Plus-Jakarta-Sans text-sm font-semibold text-(--secondary-text) transition hover:border-red-500/50 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
						>
							Clear all
						</button>
					</div>
				</div>

				{notifications.length > 0 ? (
					<div className="space-y-3">
						{notifications.map((notification) => (
							<article
								key={notification._id}
								className={`${notification.read ? "bg-white/[0.018]" : "border-(--primary-color)/30 bg-(--primary-color)/8"} flex items-start gap-4 rounded-lg border border-white/10 p-4 sm:p-5`}
							>
								<Link
									to={`/profile/${notification.sender._id}`}
									className="shrink-0"
								>
									<img
										src={
											notification
												.sender
												.picture
										}
										alt={
											notification
												.sender
												.name
										}
										className="h-12 w-12 rounded-full border border-(--primary-color) object-cover"
									/>
								</Link>

								<div className="min-w-0 flex-1">
									<p className="font-Plus-Jakarta-Sans text-sm leading-6 text-(--secondary-text) sm:text-base">
										<Link
											to={`/profile/${notification.sender._id}`}
											className="font-semibold text-(--primary-color) underline-offset-2 hover:underline"
										>
											{
												notification
													.sender
													.name
											}
										</Link>{" "}
										{
											notification.content
										}
									</p>

									<div className="mt-2 flex items-center gap-3 font-Plus-Jakarta-Sans text-xs text-(--secondary-text)">
										<time
											dateTime={
												notification.createdAt
											}
										>
											{new Date(
												notification.createdAt,
											).toLocaleDateString(
												"en-Eg",
												{
													timeZone: "Africa/Cairo",
													dateStyle:
														"long",
												},
											)}
										</time>
										<span>
											{new Date(
												notification.createdAt,
											).toLocaleTimeString(
												"en-Eg",
												{
													timeZone: "Africa/Cairo",
													timeStyle:
														"short",
												},
											)}
										</span>
										{!notification.read && (
											<span className="rounded-full bg-(--primary-color)/15 px-2 py-0.5 text-(--primary-color)">
												Unread
											</span>
										)}
									</div>
								</div>
							</article>
						))}
					</div>
				) : (
					<div className="flex min-h-[50vh] flex-col items-center justify-center rounded-lg border border-dashed border-white/10 text-center">
						<img
							src="/notifications.webp"
							alt=""
							className="w-36"
						/>
						<h2 className="mt-3 font-Plus-Jakarta-Sans text-lg font-medium text-(--primary-text)">
							No notifications found
						</h2>
						<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
							New activity from properties and users
							will appear here.
						</p>
					</div>
				)}
			</section>
			<Footer />
		</main>
	);
}

export default Notifications;
