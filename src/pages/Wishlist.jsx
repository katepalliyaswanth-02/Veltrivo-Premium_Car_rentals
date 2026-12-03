
import { Link } from "react-router-dom";
import { Heart, ArrowRight, Trash2 } from "lucide-react";

import { cars } from "../data/cars.js";
import CarCard from "../components/CarCard";
import { useRentalStore } from "../store/useRentalStore";

export default function Wishlist() {
  const { wishlist, clearWishlist } = useRentalStore();

  const savedCars = cars.filter(
    (car) => wishlist.includes(car.id)
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-[70vh]">

      <p className="text-gold tracking-[0.3em] text-xs">
        YOUR PERSONAL COLLECTION
      </p>

      <h1 className="font-display text-5xl md:text-6xl mt-5">
        My Wishlist
      </h1>

      <p className="text-gray-400 mt-5">
        Keep your favourite vehicles ready for your next journey.
      </p>

      {savedCars.length === 0 ? (

        <div className="text-center py-24">

          <Heart
            size={70}
            className="text-gold mx-auto"
          />

          <h2 className="text-3xl mt-6">
            Your wishlist is empty
          </h2>

          <p className="text-gray-400 mt-4">
            Explore our collection and save the cars you love.
          </p>

          <Link
            to="/fleet"
            className="inline-flex items-center gap-3 bg-gold text-black px-7 py-4 mt-8 font-bold"
          >
            Explore Fleet
            <ArrowRight size={20} />
          </Link>

        </div>

      ) : (

        <>

          <div className="flex justify-between items-center mt-10 mb-6">

            <p className="text-gray-400">
              {savedCars.length} saved vehicles
            </p>

            <button
              onClick={clearWishlist}
              className="flex items-center gap-2 text-red-400"
            >
              <Trash2 size={18} />
              Clear Wishlist
            </button>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {savedCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}

          </div>

        </>

      )}

    </main>
  );
}
