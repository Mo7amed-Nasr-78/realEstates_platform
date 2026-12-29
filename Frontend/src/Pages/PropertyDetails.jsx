import { useState } from "react";
import { useProps } from "../components/PropsProvider";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
	PiStarFill,
	PiStar,
	PiPaperPlaneTilt,
	PiHeartFill,
	PiHeart,
	PiMapPin,
	PiBed,
	PiBathtub,
	PiGarage,
	PiRuler,
	PiClock,
} from "react-icons/pi";
import api, { getAccessToken } from "../../utils/axiosInstance";
// Components
import Header from "../components/Header";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import BookingModal from "../components/BookingModal";
import { useListing } from "../../api/hooks/listings/useListing";
import { useListings } from "../../api/hooks/listings/useListings";

function PropertyDetails() {
	// Router states
	const { id } = useParams();
	const navigate = useNavigate();
	const {
		// token, /
		user,
		favorites,
		setNewFavorite,
		setIsLoading,
	} = useProps();

	// Component states
	// const [ property, setProperty ] = useState(null);
	const { data: propertyRes } = useListing(id);
	const property = propertyRes?.data.property;
	// const [ properties, setProperties ] = useState(null);
	const { data: propertiesRes } = useListings({ page: 1, perPage: 6 });
	const properties = propertiesRes?.data.properties;

	const [imgView, setImgView] = useState(0);
	const [readMore, setReadMore] = useState(false);
	const [openBookingModal, setOpenBookingModal] = useState(false);

	const recommendedProperties =
		properties?.filter((item) => item._id !== id).slice(0, 3) || [];

	const onConfirm = async (bookingInfo) => {
		if (!getAccessToken()) {
			Alert("warning", "You need to sign in first");
			setOpenBookingModal(false);
			return;
		}

		setIsLoading(true);
		try {
			const {
				data: { message },
			} = await api.post(`/api/booking/create`, {
				...bookingInfo,
				propertyId: id,
			});

			Alert("success", message);
		} catch (err) {
			if (err.response) {
				Alert("error", err.response.data.message);
			} else {
				Alert("error", err.message);
			}
		} finally {
			setIsLoading(false);
			setOpenBookingModal(!openBookingModal);
		}
	};

	const createNewChat = async (otherUserId) => {
		if (!getAccessToken()) {
			Alert("warning", "You need to sign in first");
			return;
		}

		try {
			const {
				data: { chat },
			} = await api.get(`/api/chat/create/${otherUserId}`);
			navigate(`/messages/${chat._id}`);
		} catch (err) {
			if (err.response) {
				Alert("error", err.response.data.message);
			} else {
				Alert("error", err.message);
			}
		}
	};

	return (
		<main className={`${openBookingModal ? "overflow-hidden" : ""}`}>
			<Header />
			<section className="w-full mt-26 mb-20 lg:mt-36">
				<div className="container mx-auto px-5 md:px-0">
					<div className="mb-7 flex items-end justify-between border-b border-white/10 pb-5">
						<div>
							<p className="mb-2 font-Plus-Jakarta-Sans text-sm font-semibold uppercase text-(--primary-color)">
								Property details
							</p>
							<h1 className="font-Playfair text-4xl font-semibold text-(--primary-text) sm:text-5xl">
								Residence overview
							</h1>
						</div>
					</div>

					<div className="relative grid grid-cols-12 items-start gap-6">
						{property && properties ? (
							<>
								<div className="col-span-12 h-full lg:col-span-8">
									<div className="relative h-90 overflow-hidden rounded-lg border border-white/10 bg-(--secondary-color) md:h-140">
										<img
											src={
												property
													.propertyImages[
													imgView
												]
											}
											alt={
												property.name
											}
											loading="lazy"
											className="h-full w-full object-cover object-center"
										/>
										<div className="absolute w-full top-6 flex items-center justify-end sm:justify-between px-6">
											<div className="hidden sm:flex items-center gap-4">
												<div
													className={`${!property.forSale ? "hidden" : "flex items-center gap-2"} py-2 px-3 rounded-xl bg-(--primary-text)`}
												>
													<div className="w-2 h-2 rounded-full bg-(--primary-color)"></div>
													<span className="font-Plus-Jakarta-Sans font-medium text-sm text-(--black-color) capitalize">
														for
														sale
													</span>
												</div>
												<div
													className={`${!property.forRent ? "hidden" : "flex items-center gap-2"} py-2 px-3 rounded-xl bg-(--primary-text)`}
												>
													<div className="w-2 h-2 rounded-full bg-(--primary-color)"></div>
													<span className="font-Plus-Jakarta-Sans font-medium text-sm text-(--black-color) capitalize">
														for
														rent
													</span>
												</div>
											</div>
											<div
												onClick={() =>
													setNewFavorite(
														property,
													)
												}
												className="group w-10 h-10 flex items-center justify-center rounded-full bg-(--secondary-color) text-2xl text-(--primary-text) cursor-pointer duration-300 ease-in-out hover:scale-95"
											>
												{favorites?.some(
													(
														favorite,
													) =>
														favorite?._id ===
														property?._id,
												) ? (
													<PiHeartFill />
												) : (
													<PiHeart />
												)}
											</div>
										</div>
										<div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto rounded-lg border border-white/10 bg-(--black-color)/70 p-2 backdrop-blur-md scrollbar-none">
											{property.propertyImages.map(
												(
													item,
													idx,
												) => (
													<button
														type="button"
														key={
															idx
														}
														onClick={() =>
															setImgView(
																idx,
															)
														}
														className={`h-16 w-20 shrink-0 overflow-hidden rounded-md border transition sm:h-20 sm:w-28 ${imgView === idx ? "border-(--primary-color)" : "border-transparent opacity-70 hover:opacity-100"}`}
														aria-label={`View image ${idx + 1}`}
													>
														<img
															src={
																item
															}
															loading="lazy"
															alt=""
															className="h-full w-full object-cover"
														/>
													</button>
												),
											)}
										</div>
									</div>
									<div className="mt-6 w-full space-y-5">
										<div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-(--secondary-color) p-5 sm:p-7 md:flex-row md:items-end md:justify-between">
											<div className="min-w-0">
												<p className="mb-2 font-Plus-Jakarta-Sans text-xs font-semibold uppercase tracking-[0.18em] text-(--primary-color)">
													Property
													overview
												</p>
												<h1 className="font-Playfair text-3xl font-semibold leading-tight text-(--primary-text) sm:text-4xl">
													{
														property.name
													}
												</h1>
												<div className="mt-3 flex items-start gap-2 text-(--secondary-text)">
													<PiMapPin className="mt-0.5 shrink-0 text-lg text-(--primary-color)" />
													<span className="font-Plus-Jakarta-Sans text-sm leading-6 sm:text-base">
														{
															property.address
														}
													</span>
												</div>
											</div>
											<div className="shrink-0 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-7 md:pt-0">
												<p className="mb-1 font-Plus-Jakarta-Sans text-xs font-semibold uppercase tracking-wider text-(--secondary-text)">
													Asking
													price
												</p>
												{property.forSale ? (
													<p className="font-Plus-Jakarta-Sans text-2xl font-bold tracking-tight text-(--primary-text)">
														$
														{Number(
															property.forSale,
														).toLocaleString()}
													</p>
												) : null}
												{property.forRent ? (
													<p className="mt-1 font-Plus-Jakarta-Sans text-sm font-medium text-(--secondary-text)">
														$
														{Number(
															property.forRent,
														).toLocaleString()}{" "}
														<span className="font-normal">
															/
															month
														</span>
													</p>
												) : null}
											</div>
										</div>
										<ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
											{[
												{
													label: "Bedrooms",
													value: property.rooms,
													Icon: PiBed,
												},
												{
													label: "Bathrooms",
													value: property.bathrooms,
													Icon: PiBathtub,
												},
												{
													label: "Garages",
													value: property.garages,
													Icon: PiGarage,
												},
												{
													label: "Area",
													value: property.area,
													Icon: PiRuler,
												},
												{
													label: "Year built",
													value: property.yearBuilt,
													Icon: PiClock,
												},
											].map(({ label, value, Icon }) => (
												<li
													key={label}
													className="rounded-xl border border-white/10 bg-(--secondary-color) p-4 transition-colors hover:border-(--primary-color)/40"
												>
													<div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-(--primary-color)/10 text-xl text-(--primary-color)">
														<Icon />
													</div>
													<p className="font-Plus-Jakarta-Sans text-xs font-medium uppercase tracking-wide text-(--secondary-text)">
														{label}
													</p>
													<p className="mt-1 font-Plus-Jakarta-Sans text-lg font-semibold text-(--primary-text)">
														{value}
													</p>
												</li>
											))}
										</ul>
										<section className="rounded-2xl border border-white/10 bg-(--secondary-color) p-5 sm:p-7">
											<div className="mb-4 flex items-center gap-3">
												<span className="h-7 w-1 rounded-full bg-(--primary-color)" />
												<h2 className="font-Playfair text-2xl font-semibold text-(--primary-text)">
													About
													this
													property
												</h2>
											</div>
											<p
												className={`${readMore ? "line-clamp-none" : "line-clamp-4"} font-Plus-Jakarta-Sans text-sm leading-7 text-(--secondary-text) sm:text-base`}
											>
												{
													property.description
												}
											</p>
											<button
												type="button"
												onClick={() =>
													setReadMore(
														!readMore,
													)
												}
												className="mt-3 font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-color) transition hover:text-(--primary-text)"
											>
												{readMore
													? "Read less"
													: "Read more"}
											</button>
										</section>
										<section className="rounded-2xl border border-white/10 bg-(--secondary-color) p-5 sm:p-7">
											<div className="mb-5 flex items-end justify-between gap-3">
												<div className="flex items-center gap-3">
													<span className="h-7 w-1 rounded-full bg-(--primary-color)" />
													<div>
														<h2 className="font-Playfair text-2xl font-semibold text-(--primary-text)">
															Property
															features
														</h2>
														<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
															Details
															that
															make
															this
															home
															stand
															out
														</p>
													</div>
												</div>
												<span className="rounded-full border border-white/10 px-3 py-1 font-Plus-Jakarta-Sans text-xs font-medium text-(--secondary-text)">
													{
														property
															.propertyFeatures
															.length
													}{" "}
													features
												</span>
											</div>
											<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
												{property.propertyFeatures.map(
													(
														feature,
														idx,
													) => {
														return (
															<li
																key={
																	idx
																}
																className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
															>
																<h4 className="font-Plus-Jakarta-Sans text-base font-semibold text-(--primary-text) capitalize">
																	{
																		feature.title
																	}
																</h4>
																<p className="mt-2 font-Plus-Jakarta-Sans text-sm leading-6 text-(--secondary-text)">
																	{
																		feature.description
																	}
																</p>
															</li>
														);
													},
												)}
											</ul>
										</section>
										<section className="rounded-2xl border border-white/10 bg-(--secondary-color) p-5 sm:p-7">
											<div className="mb-5 flex items-center gap-3">
												<span className="h-7 w-1 rounded-full bg-(--primary-color)" />
												<div>
													<h2 className="font-Playfair text-2xl font-semibold text-(--primary-text)">
														Neighborhood
														insights
													</h2>
													<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
														Get
														to
														know
														the
														area
														around
														your
														next
														home
													</p>
												</div>
											</div>
											<ul className="divide-y divide-white/10">
												{property.neighborhoodInsights.map(
													(
														insight,
														idx,
													) => {
														return (
															<li
																key={
																	idx
																}
																className="grid grid-cols-1 gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[180px_1fr] sm:gap-5"
															>
																<h4 className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)">
																	{
																		insight.title
																	}
																</h4>
																<h5 className="font-Plus-Jakarta-Sans text-sm leading-6 text-(--secondary-text)">
																	{
																		insight.description
																	}
																</h5>
															</li>
														);
													},
												)}
											</ul>
										</section>
										<section className="rounded-2xl border border-white/10 bg-(--secondary-color) p-5 sm:p-7">
											<div className="mb-5 flex items-center gap-3">
												<span className="h-7 w-1 rounded-full bg-(--primary-color)" />
												<div>
													<h2 className="font-Playfair text-2xl font-semibold text-(--primary-text)">
														Financial
														information
													</h2>
													<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
														Key
														costs
														and
														ownership
														details
													</p>
												</div>
											</div>
											<ul className="divide-y divide-white/10">
												{property.financialInfo.map(
													(
														financial,
														idx,
													) => {
														return (
															<li
																key={
																	idx
																}
																className="grid grid-cols-1 gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[180px_1fr] sm:gap-5"
															>
																<h4 className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)">
																	{
																		financial.title
																	}
																</h4>
																<h5 className="font-Plus-Jakarta-Sans font-light text-lg text-(--secondary-text) capitalize">
																	{
																		financial.description
																	}
																</h5>
															</li>
														);
													},
												)}
											</ul>
										</section>
										<section className="rounded-2xl border border-white/10 bg-(--secondary-color) p-5 sm:p-7">
											<div className="mb-5 flex items-center gap-3">
												<span className="h-7 w-1 rounded-full bg-(--primary-color)" />
												<div>
													<h2 className="font-Playfair text-2xl font-semibold text-(--primary-text)">
														Property
														history
													</h2>
													<p className="mt-1 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
														Listing
														timeline
														and
														record
													</p>
												</div>
											</div>
											<ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
												<li className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
													<h4 className="font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
														Listed
													</h4>
													<h5 className="mt-2 font-Plus-Jakarta-Sans text-base font-semibold text-(--primary-text)">
														{
															property.createdAt.split(
																"T",
															)[0]
														}
													</h5>
												</li>
												<li className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
													<h4 className="font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
														Days
														on
														Market:
													</h4>
													<h5 className="mt-2 font-Plus-Jakarta-Sans text-base font-semibold text-(--primary-text)">
														{Math.max(
															0,
															Math.floor(
																(Date.now() -
																	new Date(
																		property.createdAt,
																	).getTime()) /
																	86400000,
															),
														)}{" "}
														days
													</h5>
												</li>
												<li className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
													<h4 className="font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
														previous
														sale:
													</h4>
													<h5 className="mt-2 font-Plus-Jakarta-Sans text-base font-semibold text-(--primary-text)">
														-------
													</h5>
												</li>
											</ul>
										</section>
									</div>
								</div>

								<div className="col-span-12 flex h-full flex-col gap-6 lg:col-span-4">
									<div className="rounded-lg border border-white/10 bg-(--secondary-color) p-5">
										<p className="mb-4 font-Plus-Jakarta-Sans text-sm font-semibold uppercase text-(--primary-color)">
											Listed by
										</p>
										<div className="flex items-center gap-3 mb-2">
											<div className="min-w-14 w-14 h-14 rounded-full overflow-hidden border border-(--primary-color)">
												<img
													src={
														property
															.user
															.picture
													}
													alt="picture"
													className="w-full h-full object-cover"
												/>
											</div>
											<div className="flex flex-col">
												<h2 className="font-Plus-Jakarta-Sans font-semibold text-lg xxl:text-xl text-(--primary-text) capitalize">
													{
														property
															.user
															.name
													}
												</h2>
												<h3 className="w-full font-Plus-Jakarta-Sans font-light text-sm xxl:text-base text-(--secondary-text) capitalize line-clamp-1">
													{
														property
															.user
															.jobTitle
													}
												</h3>
											</div>
										</div>
										<div className="flex items-center justify-between mb-3">
											<Link
												to={`/profile/${property.user._id}`}
											>
												<button className="flex items-center text-(--secondary-text) hover:text-(--primary-color) hover:border-b hover:border-(--primary-color) cursor-pointer">
													<span className="font-Plus-Jakarta-Sans font-normal text-sm capitalize">
														view
														profile
													</span>
												</button>
											</Link>
											<div className="flex items-center text-base text-yellow-400">
												<PiStarFill />
												<PiStarFill />
												<PiStarFill />
												<PiStar />
												<PiStar />
											</div>
										</div>
										<p className="mb-5 font-Plus-Jakarta-Sans text-sm leading-6 text-(--secondary-text) line-clamp-4">
											{
												property
													.user
													.aboutMe
											}
										</p>
										<ul className="mb-5 space-y-2 border-y border-white/10 py-4">
											<li className="flex items-center">
												<h4 className="w-3/5 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
													Languages
												</h4>
												<h5 className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)">
													{property
														.user
														.languages
														.length >
													0
														? property.user.languages.map(
																(
																	lang,
																	idx,
																) => {
																	return (
																		[
																			0,
																			1,
																		].includes(
																			idx,
																		) && (
																			<span
																				key={
																					idx
																				}
																			>
																				{idx ===
																				0
																					? `${lang} | `
																					: lang}
																			</span>
																		)
																	);
																},
															)
														: "none"}
												</h5>
											</li>
											<li className="flex items-center">
												<h4 className="w-3/5 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
													Response
													rate
												</h4>
												<h5 className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)">
													0%
												</h5>
											</li>
											<li className="flex items-center">
												<h4 className="w-3/5 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
													Response
													time
												</h4>
												<h5 className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)">
													Within
													an
													hour
												</h5>
											</li>
											<li className="flex items-center">
												<h4 className="w-3/5 font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
													Properties
													sold
												</h4>
												<h5 className="font-Plus-Jakarta-Sans text-sm font-medium text-(--primary-text)">
													13k+
												</h5>
											</li>
										</ul>
										<div className="flex items-center justify-between gap-3">
											{user?._id ===
											property?.user
												._id ? (
												<Link
													to={
														"/stats"
													}
													className="w-full"
												>
													<button className="h-11 w-full rounded-lg bg-(--primary-color) font-Plus-Jakarta-Sans text-sm font-bold capitalize text-(--black-color) transition hover:brightness-105">
														Property
														stats
													</button>
												</Link>
											) : (
												<>
													<button
														onClick={() =>
															setOpenBookingModal(
																!openBookingModal,
															)
														}
														className="h-11 w-full rounded-lg bg-(--primary-color) font-Plus-Jakarta-Sans text-sm font-bold capitalize text-(--black-color) transition hover:brightness-105"
													>
														Schedule
														visit
													</button>
													<button
														type="button"
														onClick={() =>
															createNewChat(
																property
																	.user
																	._id,
															)
														}
														className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-(--primary-color)/50 text-xl text-(--primary-color) transition hover:bg-(--primary-color)/10"
														aria-label="Message agent"
													>
														<PiPaperPlaneTilt />
													</button>
												</>
											)}
										</div>
									</div>
									<div className="w-full">
										<div className="mb-3 flex items-end justify-between">
											<h3 className="font-Plus-Jakarta-Sans text-xl font-semibold text-(--primary-text)">
												Recommended
												properties
											</h3>
											<Link
												to="/listings"
												className="font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-color) hover:underline"
											>
												View all
											</Link>
										</div>
										{recommendedProperties.length >
										0 ? (
											<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
												{recommendedProperties.map(
													(
														item,
													) => (
														<Link
															key={
																item._id
															}
															to={`/listing/${item._id}`}
															className="group grid grid-cols-[112px_minmax(0,1fr)] overflow-hidden rounded-lg border border-white/10 bg-(--secondary-color) transition duration-300 hover:-translate-y-0.5 hover:border-(--primary-color)/40"
														>
															<div className="h-full min-h-32 overflow-hidden">
																<img
																	src={
																		item
																			.propertyImages?.[0]
																	}
																	alt={
																		item.name
																	}
																	loading="lazy"
																	className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
																/>
															</div>
															<div className="min-w-0 p-3">
																<p className="line-clamp-1 font-Plus-Jakarta-Sans text-base font-semibold text-(--primary-text)">
																	{
																		item.name
																	}
																</p>
																<p className="mt-1 font-Plus-Jakarta-Sans text-sm font-semibold text-(--primary-color)">
																	{item.forSale
																		? `$${Number(item.forSale).toLocaleString()}`
																		: item.forRent
																			? `$${Number(item.forRent).toLocaleString()} / mo`
																			: "Available"}
																</p>
																<div className="mt-3 flex items-center gap-3 text-xs text-(--secondary-text)">
																	<span className="flex items-center gap-1">
																		<PiBed />{" "}
																		{
																			item.rooms
																		}
																	</span>
																	<span className="flex items-center gap-1">
																		<PiBathtub />{" "}
																		{
																			item.bathrooms
																		}
																	</span>
																	<span className="flex items-center gap-1">
																		<PiRuler />{" "}
																		{
																			item.area
																		}
																	</span>
																</div>
																<p className="mt-2 line-clamp-1 font-Plus-Jakarta-Sans text-xs text-(--secondary-text)">
																	{
																		item.address
																	}
																</p>
															</div>
														</Link>
													),
												)}
											</div>
										) : (
											<p className="rounded-lg border border-dashed border-white/10 py-8 text-center font-Plus-Jakarta-Sans text-sm text-(--secondary-text)">
												No
												related
												properties
												available
											</p>
										)}
									</div>
								</div>
							</>
						) : (
							<Loader />
						)}
					</div>
				</div>
			</section>
			<Footer />
			{openBookingModal && (
				<BookingModal
					onConfirm={(value) => onConfirm(value)}
					onClose={() =>
						setOpenBookingModal(!openBookingModal)
					}
				/>
			)}
		</main>
	);
}

export default PropertyDetails;
