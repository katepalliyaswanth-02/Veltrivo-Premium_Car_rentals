
import { Link } from "react-router-dom";
import ServicesSection from "../components/ServicesSection";

export default function Services() {
  return (
    <main>
      <section className="bg-graphite text-center py-24 px-6">
        <p className="text-gold text-xs tracking-[0.3em]">
          EXCEPTIONAL MOBILITY
        </p>

        <h1 className="font-display text-5xl md:text-7xl mt-5">
          Our Services
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto mt-6">
          Premium transportation experiences designed around
          your lifestyle, business and special occasions.
        </p>
      </section>

      <ServicesSection />

      <div className="text-center pb-20">
        <Link
          to="/contact"
          className="inline-block bg-gold text-black px-8 py-4 font-bold"
        >
          Discuss Your Requirements
        </Link>
      </div>
    </main>
  );
}
