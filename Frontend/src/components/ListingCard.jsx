import { Link } from "react-router-dom";
import { useProps } from "./PropsProvider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
	PiBed,
	PiBathtub,
	PiGarage,
	PiRulerDuotone,
	PiHeart,
	PiHeartFill,
} from "react-icons/pi";

function ListingCard({
	listing: {
		_id,
		name,
		rooms,
		bathrooms,
		garages,
		area,
		description,
		forSale,
		forRent,
		propertyImages,
	},
}) {
	const { favorites, addFavorite, removeFavorite } = useProps();

	const isFavorite = favorites?.some(
		(favorite) => favorite.property === _id,
	);

	return (
		<Card
			className="group col-span-12 flex h-full min-h-[470px] w-full flex-col overflow-hidden rounded-lg border border-white/10 p-2 transition duration-300 hover:-translate-y-1 hover:border-(--primary-color)/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:col-span-6 lg:col-span-4"
			data-propertyid={_id}
		>
			<div className="relative aspect-[16/10] overflow-hidden rounded-md bg-(--bg-color)">
				<img
					src={propertyImages?.[0]}
					alt={name}
					loading="lazy"
					className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
				/>

				<div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
					<span className="rounded-md border border-white/10 bg-(--black-color)/80 px-3 py-1.5 font-Plus-Jakarta-Sans text-sm font-semibold text-white backdrop-blur-md">
						{forSale
							? `$${Number(forSale).toLocaleString()} · For sale`
							: forRent
								? "For rent"
								: "Available"}
					</span>

					<button
						type="button"
						onClick={() =>
							isFavorite
								? removeFavorite(_id)
								: addFavorite(_id)
						}
						className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-(--black-color)/75 text-xl text-white backdrop-blur-md transition hover:scale-95 hover:text-(--primary-color)"
						aria-label={
							isFavorite
								? "Remove from favorites"
								: "Add to favorites"
						}
						aria-pressed={isFavorite}
					>
						{isFavorite ? <PiHeartFill /> : <PiHeart />}
					</button>
				</div>
			</div>

			<div className="flex flex-1 flex-col px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
				<h3 className="line-clamp-1 font-Plus-Jakarta-Sans text-xl font-semibold text-(--primary-text) capitalize">
					{name}
				</h3>

				<div className="mt-3 grid grid-cols-2 gap-2 border-y border-white/10 py-3 sm:grid-cols-4">
					<div className="flex items-center gap-2 text-(--secondary-text)">
						<PiBed className="text-xl text-(--primary-color)" />
						<span className="font-Plus-Jakarta-Sans text-sm">
							<strong className="font-semibold text-(--primary-text)">
								{rooms}
							</strong>{" "}
							beds
						</span>
					</div>
					<div className="flex items-center gap-2 text-(--secondary-text)">
						<PiBathtub className="text-xl text-(--primary-color)" />
						<span className="font-Plus-Jakarta-Sans text-sm">
							<strong className="font-semibold text-(--primary-text)">
								{bathrooms}
							</strong>{" "}
							baths
						</span>
					</div>
					<div className="flex items-center gap-2 text-(--secondary-text)">
						<PiGarage className="text-xl text-(--primary-color)" />
						<span className="font-Plus-Jakarta-Sans text-sm">
							<strong className="font-semibold text-(--primary-text)">
								{garages}
							</strong>{" "}
							garage
						</span>
					</div>
					<div className="flex items-center gap-2 text-(--secondary-text)">
						<PiRulerDuotone className="text-xl text-(--primary-color)" />
						<span className="font-Plus-Jakarta-Sans text-sm">
							<strong className="font-semibold text-(--primary-text)">
								{area}
							</strong>{" "}
							sqft
						</span>
					</div>
				</div>

				<p className="mt-3 line-clamp-2 min-h-12 font-Plus-Jakarta-Sans text-sm leading-6 text-(--secondary-text)">
					{description}
				</p>

				<div className="mt-auto pt-4">
					<Link
						to={`/listing/${_id}`}
						className="block w-full"
					>
						<Button className="h-11 w-full rounded-lg font-Plus-Jakarta-Sans text-sm font-bold capitalize">
							Preview property
						</Button>
					</Link>
				</div>
			</div>
		</Card>
	);
}

export default ListingCard;
