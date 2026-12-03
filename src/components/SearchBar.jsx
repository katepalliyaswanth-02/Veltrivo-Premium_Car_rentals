
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, CalendarDays, CarFront } from "lucide-react";
import toast from "react-hot-toast";

export default function SearchBar() {
  const navigate = useNavigate();

  const [city, setCity] = useState("Hyderabad");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [rentalType, setRentalType] = useState("Self Drive");

  const today = new Date();
  const localToday = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleSearch = (event) => {
    event.preventDefault();

    if (!pickup || !dropoff) {
      toast.error("Please select your rental dates.");
      return;
    }

    if (pickup < localToday || dropoff <= pickup) {
      toast.error("Please select valid future rental dates.");
      return;
    }

    const params = new URLSearchParams({
      city,
      pickup,
      dropoff,
      rentalType
    });

    navigate(`/fleet?${params.toString()}`);
  };

  const inputClass =
    "w-full bg-obsidian border border-white/10 p-3 mt-2 text-white outline-none focus:border-gold";

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 -mt-10">

      <form
        onSubmit={handleSearch}
        className="bg-graphite border border-white/10 shadow-2xl p-6 md:p-8"
      >
        <p className="text-gold tracking-widest text-xs font-bold">
          YOUR NEXT JOURNEY STARTS HERE
        </p>

        <h2 className="font-display text-3xl mt-2 mb-6">
          Reserve Your Experience
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">

          <label className="text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-gold" />
              Pickup City
            </span>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputClass}
            >
              <option>Hyderabad</option>
              <option>Bangalore</option>
              <option>Chennai</option>
              <option>Mumbai</option>
              <option>Delhi</option>
            </select>
          </label>

          <label className="text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <CalendarDays size={16} className="text-gold" />
              Pickup Date
            </span>

            <input
              type="date"
              min={localToday}
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className={inputClass}
              required
            />
          </label>

          <label className="text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <CalendarDays size={16} className="text-gold" />
              Return Date
            </span>

            <input
              type="date"
              min={pickup || localToday}
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              className={inputClass}
              required
            />
          </label>

          <label className="text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <CarFront size={16} className="text-gold" />
              Rental Type
            </span>

            <select
              value={rentalType}
              onChange={(e) => setRentalType(e.target.value)}
              className={inputClass}
            >
              <option>Self Drive</option>
              <option>Chauffeur Driven</option>
            </select>
          </label>

          <button
            type="submit"
            className="bg-gold text-black p-3 font-bold flex items-center justify-center gap-2 hover:bg-white transition"
          >
            <Search size={19} />
            Find My Car
          </button>

        </div>
      </form>
    </section>
  );
}
