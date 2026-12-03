
import { Link } from "react-router-dom";
import { CarFront, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

        <div>
          <div className="flex items-center gap-3">
            <CarFront size={32} className="text-gold" />
            <h2 className="text-xl font-bold tracking-widest">
              VELTRIVO
            </h2>
          </div>

          <p className="text-gray-400 mt-5 leading-relaxed text-sm">
            Redefining premium mobility through exceptional vehicles,
            personalized experiences and timeless luxury.
          </p>

          <p className="text-gold font-display text-xl mt-5">
            Beyond the Drive.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-5">Quick Links</h3>

          <div className="flex flex-col gap-3 text-gray-400 text-sm">
            <Link to="/" className="hover:text-gold">Home</Link>
            <Link to="/fleet" className="hover:text-gold">Our Fleet</Link>
            <Link to="/services" className="hover:text-gold">Services</Link>
            <Link to="/about" className="hover:text-gold">About Us</Link>
            <Link to="/contact" className="hover:text-gold">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-5">Our Services</h3>

          <div className="flex flex-col gap-3 text-gray-400 text-sm">
            <Link to="/services">Self Drive Rentals</Link>
            <Link to="/services">Chauffeur Driven</Link>
            <Link to="/services">Airport Transfers</Link>
            <Link to="/services">Corporate Travel</Link>
            <Link to="/services">Wedding Rentals</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-5">Contact</h3>

          <div className="flex flex-col gap-4 text-gray-400 text-sm">
            <p className="flex gap-3 items-center">
              <MapPin size={18} className="text-gold" />
              Hyderabad, India
            </p>

            <Link to="/contact" className="flex gap-3 items-center">
              <Mail size={18} className="text-gold" />
              Send an enquiry
            </Link>

            <p className="text-xs">
              Premium mobility demonstration project.
            </p>
          </div>
        </div>

      </div>

      <div className="border-t border-white/10 py-6 text-center text-gray-500 text-xs px-6">
        © {new Date().getFullYear()} Veltrivo. All rights reserved.
        <p className="mt-2">
          Designed for extraordinary journeys.
        </p>
      </div>

    </footer>
  );
}
