
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  MessageCircle,
  X,
  Sparkles,
  CarFront,
  CalendarDays,
  Headphones,
  ArrowUpRight
} from "lucide-react";

import { getWhatsAppUrl } from "../config/site";

const options = [
  {
    title: "Find the right vehicle",
    icon: Sparkles,
    reply:
      "Our Smart Ride Match recommends vehicles based on your budget, journey purpose and seating requirements.",
    link: "/smart-match",
    action: "Find My Ride"
  },

  {
    title: "Explore luxury cars",
    icon: CarFront,
    reply:
      "Explore our premium collection of luxury sedans, SUVs and performance vehicles.",
    link: "/fleet",
    action: "Explore Fleet"
  },

  {
    title: "Manage my reservation",
    icon: CalendarDays,
    reply:
      "You can view your demo reservations, print receipts and manage cancellations from My Bookings.",
    link: "/my-bookings",
    action: "My Bookings"
  },

  {
    title: "Speak to our team",
    icon: Headphones,
    reply:
      "For personalized travel assistance and business enquiries, please contact our team.",
    link: "/contact",
    action: "Contact Us"
  }
];

export default function Concierge() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const whatsappUrl = getWhatsAppUrl(
    "Hello Veltrivo! I would like to enquire about premium car rentals."
  );

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-[60] no-print">

      {open && (

        <section
          aria-label="Veltrivo Concierge"
          className="w-[calc(100vw-2rem)] sm:w-[370px] max-h-[75dvh] overflow-y-auto bg-graphite border border-gold/30 shadow-2xl mb-4 rounded-xl animate-reveal"
        >

          {/* HEADER */}

          <div className="bg-gold text-black p-5 flex items-center gap-3">

            <div className="bg-black/10 rounded-full p-3">
              <Headphones size={24} />
            </div>

            <div className="flex-1">

              <h2 className="font-bold">
                Veltrivo Concierge
              </h2>

              <p className="text-xs mt-1">
                Your digital travel assistant
              </p>

            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close concierge"
            >
              <X size={23} />
            </button>

          </div>

          {/* CONTENT */}

          <div className="p-5">

            <div className="bg-obsidian border border-white/10 p-4 rounded-lg text-sm text-gray-300 leading-relaxed">

              Welcome to Veltrivo.

              <br /><br />

              How may I assist you with your
              next premium journey?

            </div>

            <div className="space-y-3 mt-5">

              {options.map((option) => {

                const Icon = option.icon;

                return (
                  <button
                    key={option.title}
                    onClick={() => setSelected(option)}
                    className="w-full flex items-center gap-3 text-left border border-white/10 p-3 rounded-lg text-sm hover:border-gold hover:text-gold transition-colors"
                  >

                    <Icon
                      size={19}
                      className="text-gold shrink-0"
                    />

                    {option.title}

                  </button>
                );
              })}

            </div>

            {selected && (

              <div className="bg-obsidian border border-gold/20 p-4 mt-5 rounded-lg">

                <p className="text-sm text-gray-300 leading-relaxed">
                  {selected.reply}
                </p>

                <Link
                  to={selected.link}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gold text-black font-bold text-sm p-3 mt-4 rounded-md"
                >
                  {selected.action}
                  <ArrowUpRight size={16} />
                </Link>

              </div>

            )}

            {whatsappUrl ? (

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-600 text-white font-semibold p-3 mt-5 rounded-lg text-sm"
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </a>

            ) : (

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 border border-gold text-gold p-3 mt-5 rounded-lg text-sm"
              >
                Contact Our Team
              </Link>

            )}

            <p className="text-center text-gray-500 text-[10px] mt-5">
              VELTRIVO PREMIUM MOBILITY
            </p>

          </div>

        </section>

      )}

      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-label={open ? "Close concierge" : "Open concierge"}
        aria-expanded={open}
        className="ml-auto flex items-center justify-center w-14 h-14 bg-gold text-black rounded-full shadow-xl hover:scale-105 transition-transform"
      >

        {open ? (
          <X size={26} />
        ) : (
          <MessageCircle size={27} />
        )}

      </button>

    </div>
  );
}
