
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, CarFront } from "lucide-react";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars.js";

export default function Fleet() {
  const [params, setParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const selectedVehicle = params.get("vehicle");

  const categories = [
    "All",
    ...new Set(cars.map((car) => car.category))
  ];

  const filteredCars = cars
    .filter((car) => {
      const matchesSearch = `${car.name} ${car.brand}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || car.category === category;

      const matchesVehicle =
        !selectedVehicle || String(car.id) === selectedVehicle;

      return matchesSearch && matchesCategory && matchesVehicle;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setSort("default");

    const nextParams = new URLSearchParams(params);
    nextParams.delete("vehicle");
    setParams(nextParams);
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-screen">

      <div className="mb-12">
        <p className="text-gold text-xs tracking-[0.3em]">
          THE VELTRIVO COLLECTION
        </p>

        <h1 className="font-display text-5xl md:text-6xl mt-4">
          Find Your Perfect Drive
        </h1>

        <p className="text-gray-400 mt-5">
          Explore our curated collection of premium vehicles.
        </p>
      </div>

      {params.get("city") && (
        <div className="bg-graphite border border-gold/30 p-5 mb-8">
          <p className="text-gold font-bold">Your Journey</p>
          <p className="text-gray-300 text-sm mt-2">
            {params.get("city")} · {params.get("pickup")} to{" "}
            {params.get("dropoff")} · {params.get("rentalType")}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Demo fleet — live availability is not yet connected.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4 mb-8">

        <div className="flex items-center gap-3 bg-graphite border border-white/10 px-4">
          <Search size={20} className="text-gold" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brand or vehicle..."
            className="w-full py-4 outline-none bg-transparent"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-graphite border border-white/10 p-4 outline-none"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-graphite border border-white/10 p-4 outline-none"
        >
          <option value="default">Recommended</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-400">
          {filteredCars.length} vehicles found
        </p>

        <button
          onClick={resetFilters}
          className="text-gold text-sm"
        >
          Reset Filters
        </button>
      </div>

      {filteredCars.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <CarFront size={60} className="text-gold mx-auto" />
          <h2 className="text-2xl mt-5">No vehicles found</h2>
          <p className="text-gray-400 mt-3">
            Try changing your search or filters.
          </p>
          <button
            onClick={resetFilters}
            className="bg-gold text-black px-6 py-3 mt-6 font-bold"
          >
            View All Vehicles
          </button>
        </div>
      )}

    </main>
  );
}
