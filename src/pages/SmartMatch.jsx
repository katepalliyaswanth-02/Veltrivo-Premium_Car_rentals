
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Sparkles,
  ArrowUpRight,
  Users,
  CheckCircle,
  CarFront,
  SlidersHorizontal
} from "lucide-react";

import { cars } from "../data/cars.js";
import { recommendCars } from "../utils/matchEngine";
import { formatCurrency } from "../utils/pricing";

export default function SmartMatch() {
  const [preferences, setPreferences] = useState({
    purpose: "business",
    passengers: "4",
    budget: "10000",
    rentalType: "Self Drive"
  });

  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setPreferences((previous) => ({
      ...previous,
      [name]: value
    }));

    setSearched(false);
    setResults([]);
  }

  function handleMatch(e) {
    e.preventDefault();

    const recommendations = recommendCars(
      cars,
      preferences
    );

    setResults(recommendations);
    setSearched(true);
  }

  const inputClass =
    "w-full bg-obsidian border border-white/10 p-4 mt-3 text-white outline-none focus:border-gold";

  return (
    <main className="min-h-screen">

      {/* HERO SECTION */}

      <section className="relative overflow-hidden border-b border-white/10">

        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-obsidian to-obsidian" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">

          <div className="inline-flex items-center gap-2 border border-gold/30 text-gold px-4 py-2 text-xs tracking-widest">
            <Sparkles size={16} />
            INTELLIGENT MOBILITY
          </div>

          <h1 className="font-display text-5xl md:text-7xl mt-8 leading-tight">
            Find Your
            <span className="block text-gold">
              Perfect Drive.
            </span>
          </h1>

          <p className="text-gray-400 max-w-xl mt-6 leading-relaxed">
            Tell us about your journey and discover
            the premium vehicles best suited to your
            budget, lifestyle and travel requirements.
          </p>

        </div>

      </section>

      {/* MATCH FORM */}

      <section className="max-w-7xl mx-auto px-6 py-14">

        <form
          onSubmit={handleMatch}
          className="bg-graphite border border-white/10 p-6 md:p-10"
        >

          <div className="flex items-center gap-3 mb-8">

            <SlidersHorizontal className="text-gold" />

            <h2 className="text-2xl font-bold">
              Personalize Your Journey
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <label className="text-sm text-gray-300">

              Journey Purpose

              <select
                name="purpose"
                value={preferences.purpose}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="business">
                  Business Travel
                </option>

                <option value="family">
                  Family Vacation
                </option>

                <option value="wedding">
                  Wedding & Events
                </option>

                <option value="adventure">
                  Adventure Trip
                </option>

                <option value="airport">
                  Airport Transfer
                </option>

                <option value="leisure">
                  Luxury Leisure
                </option>
              </select>

            </label>

            <label className="text-sm text-gray-300">

              Required Seats

              <select
                name="passengers"
                value={preferences.passengers}
                onChange={handleChange}
                className={inputClass}
              >
                {[2, 3, 4, 5, 6, 7].map((number) => (
                  <option key={number} value={number}>
                    {number} Seats
                  </option>
                ))}
              </select>

            </label>

            <label className="text-sm text-gray-300">

              Rental Preference

              <select
                name="rentalType"
                value={preferences.rentalType}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Self Drive</option>
                <option>Chauffeur Driven</option>
              </select>

            </label>

            <label className="text-sm text-gray-300">

              Maximum Daily Budget

              <select
                name="budget"
                value={preferences.budget}
                onChange={handleChange}
                className={inputClass}
              >
                {[3000, 5000, 8000, 10000, 15000, 25000, 50000]
                  .map((amount) => (
                    <option key={amount} value={amount}>
                      {formatCurrency(amount)}
                    </option>
                  ))}
              </select>

            </label>

          </div>

          <button
            type="submit"
            className="w-full mt-8 bg-gold text-black font-bold py-5 flex items-center justify-center gap-3 hover:bg-white transition-colors"
          >
            <Sparkles size={21} />

            Find My Perfect Ride

            <ArrowUpRight size={20} />
          </button>

          <p className="text-gray-500 text-xs text-center mt-4">
            Recommendations are based on demo fleet
            specifications and estimated daily pricing.
          </p>

        </form>

      </section>

      {/* RECOMMENDATION RESULTS */}

      {searched && (

        <section className="max-w-7xl mx-auto px-6 pb-20 animate-reveal">

          <p className="text-gold text-xs tracking-[0.3em]">
            PERSONALIZED RECOMMENDATIONS
          </p>

          <h2 className="font-display text-4xl mt-4 mb-10">
            Your Perfect Matches
          </h2>

          {results.length === 0 ? (

            <div className="bg-graphite border border-white/10 text-center p-12">

              <CarFront
                size={60}
                className="mx-auto text-gold"
              />

              <h3 className="text-2xl mt-6">
                No Matching Vehicles
              </h3>

              <p className="text-gray-400 mt-4">
                Try increasing your budget or changing
                your seating requirements.
              </p>

            </div>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

              {results.map((car, index) => (

                <article
                  key={car.id}
                  className="bg-graphite border border-white/10 hover:border-gold transition-all duration-300 overflow-hidden"
                >

                  <div className="relative h-56 overflow-hidden bg-obsidian">

                    <img
                      src={car.image}
                      alt={car.name}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />

                    {index === 0 && (
                      <span className="absolute top-4 left-4 bg-gold text-black text-xs font-bold px-4 py-2">
                        BEST MATCH
                      </span>
                    )}

                    <span className="absolute top-4 right-4 bg-black/80 text-green-400 px-3 py-2 text-sm font-bold">
                      {car.matchScore}% Match
                    </span>

                  </div>

                  <div className="p-6">

                    <p className="text-gold text-xs tracking-widest">
                      {car.category}
                    </p>

                    <h3 className="text-2xl font-bold mt-3">
                      {car.name}
                    </h3>

                    <p className="flex items-center gap-2 text-gray-400 text-sm mt-4">

                      <Users size={17} />

                      {car.seats ?? car.capacity} Seats

                    </p>

                    <div className="h-2 bg-white/10 rounded-full mt-6 overflow-hidden">

                      <div
                        className="h-full bg-gold rounded-full"
                        style={{
                          width: `${car.matchScore}%`
                        }}
                      />

                    </div>

                    <div className="space-y-3 mt-6">

                      {car.matchReasons.map((reason) => (

                        <p
                          key={reason}
                          className="flex items-start gap-2 text-gray-300 text-sm"
                        >
                          <CheckCircle
                            size={17}
                            className="text-green-400 shrink-0"
                          />

                          {reason}

                        </p>

                      ))}

                    </div>

                    <div className="border-t border-white/10 mt-6 pt-6">

                      <p className="text-gold text-3xl font-bold">
                        {formatCurrency(car.estimatedDailyPrice)}
                      </p>

                      <p className="text-gray-500 text-xs mt-2">
                        Estimated daily rental
                      </p>

                    </div>

                    <Link
                      to={`/booking/${car.id}?rentalType=${encodeURIComponent(preferences.rentalType)}`}
                      className="flex items-center justify-center gap-3 bg-gold text-black font-bold py-4 mt-6 hover:bg-white"
                    >
                      Reserve This Vehicle
                      <ArrowUpRight size={18} />
                    </Link>

                    <Link
                      to={`/car/${car.id}`}
                      className="block text-center text-gold text-sm mt-4"
                    >
                      View Vehicle Details
                    </Link>

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

      )}

    </main>
  );
}
