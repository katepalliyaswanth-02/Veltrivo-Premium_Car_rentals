
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Headphones, CarFront } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative min-h-[650px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(11,13,16,0.98), rgba(11,13,16,0.65), rgba(11,13,16,0.2)), url('/images/hero/hero.jpg')"
      }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full py-24">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-gold text-xs md:text-sm tracking-[0.35em] font-bold mb-6">
            REDEFINING PREMIUM MOBILITY
          </p>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-tight">
            Your Journey.
            <span className="block text-gold">
              Your Signature.
            </span>
          </h1>

          <p className="text-gray-300 text-lg max-w-xl mt-7 leading-relaxed">
            Discover an exceptional collection of premium vehicles,
            personalized service and extraordinary travel experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <Link
              to="/fleet"
              className="flex items-center gap-3 bg-gold text-black px-7 py-4 font-bold hover:bg-white transition"
            >
              Explore Collection
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/services"
              className="border border-white/40 px-7 py-4 font-bold hover:border-gold hover:text-gold transition"
            >
              Our Services
            </Link>

          </div>

          <div className="flex flex-wrap gap-6 mt-12 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <ShieldCheck className="text-gold" size={20} />
              Premium Standards
            </span>

            <span className="flex items-center gap-2">
              <CarFront className="text-gold" size={20} />
              Exclusive Fleet
            </span>

            <span className="flex items-center gap-2">
              <Headphones className="text-gold" size={20} />
              Dedicated Support
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
