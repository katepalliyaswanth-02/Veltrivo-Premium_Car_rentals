
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Gem,
  Clock,
  BadgeCheck
} from "lucide-react";

import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import CarCard from "../components/CarCard";
import ServicesSection from "../components/ServicesSection";
import { cars } from "../data/cars.js";

export default function Home() {
  const featuredCars = cars.filter((car) => car.featured);

  return (
    <main>

      <Hero />
      <SearchBar />

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex flex-wrap items-end justify-between gap-5 mb-10">

          <div>
            <p className="text-gold tracking-[0.3em] text-xs font-bold">
              THE SIGNATURE COLLECTION
            </p>

            <h2 className="font-display text-4xl md:text-5xl mt-4">
              Exceptional Cars.
              <span className="block text-gold">
                Extraordinary Experiences.
              </span>
            </h2>
          </div>

          <Link
            to="/fleet"
            className="flex items-center gap-2 text-gold border-b border-gold pb-2"
          >
            View Entire Fleet
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

      </section>

      <section className="bg-graphite border-y border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">

          {[
            { icon: Gem, title: "Premium Fleet", text: "Exceptional vehicles" },
            { icon: ShieldCheck, title: "Safety First", text: "Quality-focused mobility" },
            { icon: Clock, title: "Flexible Rentals", text: "Your journey, your schedule" },
            { icon: BadgeCheck, title: "Transparent Pricing", text: "Clear rental estimates" }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title}>
                <Icon size={35} className="text-gold mx-auto mb-4" />
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-gray-400 text-sm mt-2">{item.text}</p>
              </div>
            );
          })}

        </div>
      </section>

      <ServicesSection />

      <section className="bg-graphite px-6 py-20 text-center">

        <p className="text-gold text-xs tracking-[0.3em]">
          YOUR JOURNEY AWAITS
        </p>

        <h2 className="font-display text-4xl md:text-6xl mt-5">
          Ready to Drive Beyond Ordinary?
        </h2>

        <p className="text-gray-400 mt-5">
          Find the perfect vehicle for your next extraordinary experience.
        </p>

        <Link
          to="/fleet"
          className="inline-flex items-center gap-3 bg-gold text-black font-bold px-8 py-4 mt-8 hover:bg-white transition"
        >
          Discover Our Fleet
          <ArrowRight size={20} />
        </Link>

      </section>

    </main>
  );
}
