
import { useState } from "react";
import {
  useParams,
  Link,
  useLocation
} from "react-router-dom";

import {
  ArrowLeft,
  Users,
  Fuel,
  Settings2,
  ShieldCheck,
  Heart,
  CarFront,
  CalendarDays,
  CheckCircle
} from "lucide-react";

import toast from "react-hot-toast";
import { cars } from "../data/cars.js";
import CarCard from "../components/CarCard";
import { useRentalStore } from "../store/useRentalStore";

export default function CarDetails() {
  const { id } = useParams();
  const location = useLocation();

  const [failedImage, setFailedImage] = useState("");

  const { wishlist, toggleWishlist } = useRentalStore();

  const car = cars.find(
    (item) => item.id === Number(id)
  );

  if (!car) {
    return (
      <main className="min-h-[60vh] text-center py-24">
        <h1 className="text-4xl">Vehicle Not Found</h1>

        <Link
          to="/fleet"
          className="inline-block mt-6 bg-gold text-black px-6 py-3"
        >
          Return to Fleet
        </Link>
      </main>
    );
  }

  const isFavourite = wishlist.includes(car.id);

  const specifications = [
    { icon: Users, label: "Seating", value: `${car.seats} Seats` },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: Fuel, label: "Fuel Type", value: car.fuel },
    { icon: CarFront, label: "Category", value: car.category }
  ];

  const features = [
    "Premium interior",
    "Air conditioning",
    "Comfortable seating",
    "Flexible rental options",
    "Chauffeur option",
    "Rental assistance"
  ];

  const relatedCars = cars
    .filter(
      (item) =>
        item.id !== car.id &&
        item.category === car.category
    )
    .slice(0, 3);

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <Link
        to={`/fleet${location.search}`}
        className="flex items-center gap-2 text-gold mb-8"
      >
        <ArrowLeft size={18} />
        Back to Fleet
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">

        <div>

          <div className="relative bg-graphite border border-white/10 overflow-hidden">

            {failedImage === car.image ? (
              <div className="h-[450px] flex flex-col items-center justify-center text-gray-500">
                <CarFront size={100} />
                <p className="mt-5">{car.name}</p>
              </div>
            ) : (
              <img
                src={car.image}
                alt={car.name}
                onError={() => setFailedImage(car.image)}
                className="w-full h-[450px] object-cover"
              />
            )}

            <span className="absolute top-5 left-5 bg-black/80 text-gold px-4 py-2 text-sm">
              {car.category}
            </span>

          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">

            {specifications.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="bg-graphite border border-white/10 p-4 text-center"
                >
                  <Icon
                    className="text-gold mx-auto mb-3"
                    size={25}
                  />

                  <p className="text-gray-400 text-xs">
                    {item.label}
                  </p>

                  <p className="font-bold text-sm mt-2">
                    {item.value}
                  </p>
                </div>
              );
            })}

          </div>

        </div>

        <div>

          <p className="text-gold tracking-[0.3em] text-xs">
            THE SIGNATURE COLLECTION
          </p>

          <h1 className="font-display text-4xl md:text-6xl mt-5">
            {car.name}
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            {car.description}
          </p>

          <div className="bg-graphite border border-gold/30 p-6 mt-8">

            <p className="text-gray-400 text-sm">
              Estimated daily rental
            </p>

            <p className="text-gold text-4xl font-bold mt-3">
              ₹{car.price.toLocaleString("en-IN")}
              <span className="text-gray-400 text-sm font-normal">
                /day
              </span>
            </p>

            <p className="text-gray-400 text-xs mt-3">
              Demo pricing. Taxes and additional services excluded.
            </p>

            <div className="flex gap-3 mt-6">

              <Link
                to={`/booking/${car.id}${location.search}`}
                className="flex-1 bg-gold text-black font-bold py-4 flex items-center justify-center gap-3 hover:bg-white"
              >
                <CalendarDays size={20} />
                Book This Car
              </Link>

              <button
                aria-label="Toggle favourite"
                aria-pressed={isFavourite}
                onClick={() => {
                  toggleWishlist(car.id);
                  toast.success(
                    isFavourite
                      ? "Removed from wishlist"
                      : "Added to wishlist"
                  );
                }}
                className="border border-gold p-4"
              >
                <Heart
                  className={
                    isFavourite
                      ? "fill-red-500 text-red-500"
                      : "text-gold"
                  }
                />
              </button>

            </div>

          </div>

          <h2 className="text-2xl font-bold mt-10">
            Rental Highlights
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">

            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-sm text-gray-300"
              >
                <CheckCircle size={18} className="text-gold" />
                {feature}
              </div>
            ))}

          </div>

          <div className="flex items-center gap-3 text-gray-400 mt-8 text-sm">
            <ShieldCheck className="text-gold" />
            Premium mobility experience
          </div>

        </div>

      </div>

      {relatedCars.length > 0 && (
        <section className="mt-24">

          <p className="text-gold tracking-widest text-xs">
            YOU MAY ALSO LIKE
          </p>

          <h2 className="font-display text-4xl mt-4 mb-8">
            Similar Vehicles
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {relatedCars.map((item) => (
              <CarCard key={item.id} car={item} />
            ))}

          </div>

        </section>
      )}

    </main>
  );
}
