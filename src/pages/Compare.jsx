
import { Link } from "react-router-dom";
import {
  GitCompareArrows,
  X,
  CarFront
} from "lucide-react";

import { cars } from "../data/cars.js";
import { useRentalStore } from "../store/useRentalStore";

export default function Compare() {
  const {
    compareList,
    toggleCompare,
    clearCompare
  } = useRentalStore();

  const selectedCars = compareList
    .map((id) => cars.find((car) => car.id === id))
    .filter(Boolean);

  const rows = [
    { label: "Brand", key: "brand" },
    { label: "Category", key: "category" },
    { label: "Seating Capacity", key: "seats" },
    { label: "Transmission", key: "transmission" },
    { label: "Fuel Type", key: "fuel" },
    { label: "Daily Rental", key: "price" }
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-[70vh]">

      <p className="text-gold tracking-[0.3em] text-xs">
        MAKE THE PERFECT CHOICE
      </p>

      <h1 className="font-display text-5xl md:text-6xl mt-5">
        Compare Vehicles
      </h1>

      <p className="text-gray-400 mt-5">
        Compare specifications and rental prices side by side.
      </p>

      {selectedCars.length < 2 ? (

        <div className="text-center py-20">

          <GitCompareArrows
            size={70}
            className="text-gold mx-auto"
          />

          <h2 className="text-3xl mt-6">
            Select Two Vehicles
          </h2>

          <p className="text-gray-400 mt-4">
            {selectedCars.length} of 2 vehicles selected.
          </p>

          {selectedCars.map((car) => (
            <div
              key={car.id}
              className="flex items-center justify-center gap-3 mt-5"
            >
              <span>{car.name}</span>

              <button
                onClick={() => toggleCompare(car.id)}
                aria-label={`Remove ${car.name}`}
                className="text-red-400"
              >
                <X size={18} />
              </button>
            </div>
          ))}

          <Link
            to="/fleet"
            className="inline-block bg-gold text-black px-7 py-4 font-bold mt-8"
          >
            Select Vehicles
          </Link>

        </div>

      ) : (

        <>

          <div className="flex justify-end mt-8 mb-5">
            <button
              onClick={clearCompare}
              className="text-red-400"
            >
              Clear Comparison
            </button>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px] border-collapse bg-graphite">

              <thead>
                <tr>

                  <th className="text-left p-6 border border-white/10">
                    Vehicle
                  </th>

                  {selectedCars.map((car) => (
                    <th
                      key={car.id}
                      className="p-6 border border-white/10 w-[35%]"
                    >

                      <div className="relative">

                        <img
                          src={car.image}
                          alt={car.name}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="w-full h-48 object-cover"
                        />

                        <button
                          onClick={() => toggleCompare(car.id)}
                          aria-label={`Remove ${car.name}`}
                          className="absolute top-2 right-2 bg-black/80 p-2"
                        >
                          <X size={18} />
                        </button>

                      </div>

                      <h2 className="text-xl mt-5">
                        {car.name}
                      </h2>

                    </th>
                  ))}

                </tr>
              </thead>

              <tbody>

                {rows.map((row) => (
                  <tr key={row.key}>

                    <th className="text-left p-5 border border-white/10 text-gray-400 font-medium">
                      {row.label}
                    </th>

                    {selectedCars.map((car) => (
                      <td
                        key={car.id}
                        className="p-5 border border-white/10 text-center"
                      >
                        {row.key === "price" ? (
                          <span className="text-gold font-bold">
                            ₹{car.price.toLocaleString("en-IN")}/day
                          </span>
                        ) : (
                          car[row.key]
                        )}
                      </td>
                    ))}

                  </tr>
                ))}

                <tr>

                  <td className="p-5 border border-white/10">
                    Reservation
                  </td>

                  {selectedCars.map((car) => (
                    <td
                      key={car.id}
                      className="p-5 border border-white/10 text-center"
                    >
                      <Link
                        to={`/car/${car.id}`}
                        className="inline-block bg-gold text-black px-6 py-3 font-bold"
                      >
                        View Details
                      </Link>
                    </td>
                  ))}

                </tr>

              </tbody>

            </table>

          </div>

          <div className="bg-graphite border border-gold/30 p-6 mt-8 flex items-center gap-4">

            <CarFront className="text-gold" size={35} />

            <div>
              <h3 className="font-bold">
                Daily Rental Price Difference
              </h3>

              <p className="text-gold text-2xl mt-2">
                ₹{Math.abs(
                  selectedCars[0].price -
                  selectedCars[1].price
                ).toLocaleString("en-IN")}
              </p>
            </div>

          </div>

        </>

      )}

    </main>
  );
}
