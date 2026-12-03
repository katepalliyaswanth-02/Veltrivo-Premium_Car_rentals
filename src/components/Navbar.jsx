
import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useLocation
} from "react-router-dom";

import {
  Menu,
  X,
  CarFront,
  ArrowUpRight,
  Heart,
  GitCompareArrows,
  CalendarDays,
  Sparkles
} from "lucide-react";

import { useRentalStore } from "../store/useRentalStore";

const links = [
  { name: "Home", path: "/" },
  { name: "Our Fleet", path: "/fleet" },
  { name: "Services", path: "/services" },
  { name: "Smart Match", path: "/smart-match" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const location = useLocation();

  const wishlist = useRentalStore(
    (state) => state.wishlist
  ) || [];

  const compareList = useRentalStore(
    (state) => state.compareList
  ) || [];

  const bookings = useRentalStore(
    (state) => state.bookings
  ) || [];

  const activeBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const actions = [
    {
      name: "My Bookings",
      path: "/my-bookings",
      icon: CalendarDays,
      count: activeBookings
    },
    {
      name: "Wishlist",
      path: "/wishlist",
      icon: Heart,
      count: wishlist.length
    },
    {
      name: "Compare",
      path: "/compare",
      icon: GitCompareArrows,
      count: compareList.length
    }
  ];

  return (
    <header className="sticky top-0 z-50 bg-obsidian/95 backdrop-blur-xl border-b border-white/10">

      <nav
        aria-label="Main navigation"
        className="max-w-[1600px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4"
      >

        {/* LOGO */}

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 shrink-0"
        >

          <CarFront
            size={30}
            className="text-gold"
          />

          <div>

            <p className="text-base sm:text-lg font-extrabold tracking-[0.2em]">
              VELTRIVO
            </p>

            <p className="text-[8px] tracking-[0.25em] text-gold">
              PREMIUM MOBILITY
            </p>

          </div>

        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden xl:flex items-center gap-5">

          {links.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `relative flex items-center gap-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-gold"
                    : "text-gray-300 hover:text-gold"
                }`
              }
            >

              {({ isActive }) => (
                <>
                  {link.path === "/smart-match" && (
                    <Sparkles size={15} />
                  )}

                  {link.name}

                  {isActive && (
                    <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-gold" />
                  )}
                </>
              )}

            </NavLink>

          ))}

        </div>

        {/* DESKTOP ACTIONS */}

        <div className="flex items-center gap-3 sm:gap-5">

          {actions.map((action) => {

            const Icon = action.icon;

            return (
              <NavLink
                key={action.path}
                to={action.path}
                title={action.name}
                aria-label={`${action.name}, ${action.count}`}
                className={({ isActive }) =>
                  `relative hidden sm:block ${
                    isActive
                      ? "text-white"
                      : "text-gold hover:text-white"
                  }`
                }
              >

                <Icon size={22} />

                {action.count > 0 && (

                  <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 bg-gold text-black text-[10px] rounded-full flex items-center justify-center font-bold">
                    {action.count}
                  </span>

                )}

              </NavLink>
            );
          })}

          <Link
            to="/fleet"
            className="hidden 2xl:flex items-center gap-2 bg-gold text-black font-bold text-sm px-5 py-3 hover:bg-white transition-colors"
          >
            Book Now
            <ArrowUpRight size={18} />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="xl:hidden text-gold"
          >

            {open ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}

          </button>

        </div>

      </nav>

      {/* MOBILE NAVIGATION */}

      {open && (

        <div
          id="mobile-navigation"
          className="xl:hidden bg-graphite border-t border-white/10 px-6 py-6 max-h-[calc(100dvh-80px)] overflow-y-auto"
        >

          <div className="space-y-2">

            {links.map((link) => (

              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 text-sm ${
                    isActive
                      ? "bg-gold/10 text-gold border-l-2 border-gold"
                      : "text-gray-300 hover:text-gold"
                  }`
                }
              >

                {link.path === "/smart-match" && (
                  <Sparkles size={18} />
                )}

                {link.name}

              </NavLink>

            ))}

          </div>

          <div className="border-t border-white/10 my-5" />

          {actions.map((action) => {

            const Icon = action.icon;

            return (
              <NavLink
                key={action.path}
                to={action.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-gold"
              >

                <Icon
                  size={20}
                  className="text-gold"
                />

                <span className="flex-1">
                  {action.name}
                </span>

                <span className="bg-gold/10 text-gold text-xs px-3 py-1 rounded-full">
                  {action.count}
                </span>

              </NavLink>
            );
          })}

          <Link
            to="/fleet"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-3 bg-gold text-black font-bold p-4 mt-6"
          >
            Book Now
            <ArrowUpRight size={18} />
          </Link>

          <p className="text-gray-500 text-xs text-center tracking-widest mt-6">
            YOUR JOURNEY. YOUR SIGNATURE.
          </p>

        </div>

      )}

    </header>
  );
}
