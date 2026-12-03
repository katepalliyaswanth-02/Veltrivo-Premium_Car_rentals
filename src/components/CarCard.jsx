
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Users,
  Fuel,
  Settings2,
  ArrowUpRight,
  CarFront,
  Heart,
  GitCompareArrows
} from "lucide-react";

import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useRentalStore } from "../store/useRentalStore";

export default function CarCard({ car }) {
  const [imageFailed, setImageFailed] = useState(false);
  const location = useLocation();

  const {
    wishlist,
    compareList,
    toggleWishlist,
    toggleCompare
  } = useRentalStore();

  const isFavourite = wishlist.includes(car.id);
  const isCompared = compareList.includes(car.id);

  function handleWishlist() {
    toggleWishlist(car.id);

    toast.success(
      isFavourite
        ? "Removed from wishlist"
        : "Added to wishlist"
    );
  }

  function handleCompare() {
    if (!isCompared && compareList.length >= 2) {
      toast.error("You can compare only two vehicles.");
      return;
    }

    toggleCompare(car.id);

    toast.success(
      isCompared
        ? "Vehicle removed from comparison"
        : "Vehicle added to comparison"
    );
  }

  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="bg-graphite border border-white/10 overflow-hidden group hover:border-gold/50 transition"
    >
      <div className="relative h-60 overflow-hidden bg-black">

        {imageFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
            <CarFront size={65} />
            <p className="mt-3">{car.name}</p>
          </div>
        ) : (
          <img
            src={car.image}
            alt={car.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
        )}

        <span className="absolute top-4 left-4 bg-black/80 text-gold px-3 py-2 text-xs">
          {car.category}
        </span>

        <button
          onClick={handleWishlist}
          aria-label="Toggle favourite"
          aria-pressed={isFavourite}
          className="absolute top-4 right-4 bg-black/80 p-3 rounded-full"
        >
          <Heart
            size={20}
            className={
              isFavourite
                ? "fill-red-500 text-red-500"
                : "text-white"
            }
          />
        </button>

      </div>

      <div className="p-6">

        <p className="text-gold text-xs tracking-widest uppercase">
          {car.brand}
        </p>

        <h3 className="text-2xl font-bold mt-2">
          {car.name}
        </h3>

        <p className="text-gray-400 text-sm mt-3 min-h-12">
          {car.description}
        </p>

        <div className="flex flex-wrap gap-4 py-5 text-xs text-gray-300 border-b border-white/10">

          <span className="flex items-center gap-2">
            <Users size={16} className="text-gold" />
            {car.seats} Seats
          </span>

          <span className="flex items-center gap-2">
            <Settings2 size={16} className="text-gold" />
            {car.transmission}
          </span>

          <span className="flex items-center gap-2">
            <Fuel size={16} className="text-gold" />
            {car.fuel}
          </span>

        </div>

        <div className="mt-5">

          <p className="text-gray-400 text-xs">
            Starting from
          </p>

          <p className="text-gold text-2xl font-bold">
            ₹{car.price.toLocaleString("en-IN")}
            <span className="text-gray-400 text-sm font-normal">
              /day
            </span>
          </p>

        </div>

        <div className="grid grid-cols-[1fr_auto] gap-3 mt-5">

          <Link
            to={`/car/${car.id}${location.search}`}
            className="bg-gold text-black font-bold p-3 flex items-center justify-center gap-2 hover:bg-white"
          >
            View Details
            <ArrowUpRight size={17} />
          </Link>

          <button
            onClick={handleCompare}
            aria-label="Toggle vehicle comparison"
            aria-pressed={isCompared}
            className={`border p-3 ${
              isCompared
                ? "bg-gold text-black border-gold"
                : "border-white/20 text-gold hover:border-gold"
            }`}
          >
            <GitCompareArrows size={20} />
          </button>

        </div>

      </div>
    </motion.article>
  );
}
