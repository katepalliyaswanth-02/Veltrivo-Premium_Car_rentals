
import { useParams, Link } from "react-router-dom";

import {
  CheckCircle,
  Printer,
  ArrowRight,
  CalendarDays
} from "lucide-react";

import { useRentalStore } from "../store/useRentalStore";
import { formatCurrency } from "../utils/pricing";

export default function BookingSuccess() {
  const { id } = useParams();

  const booking = useRentalStore(
    (state) =>
      state.bookings.find((item) => item.id === id)
  );

  if (!booking) {
    return (
      <main className="text-center py-24">
        <h1 className="text-4xl">
          Reservation Not Found
        </h1>

        <Link
          to="/my-bookings"
          className="inline-block text-gold mt-6"
        >
          View My Bookings
        </Link>
      </main>
    );
  }

  const cancelled = booking.status === "Cancelled";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">

      <div className="text-center no-print">

        <CheckCircle
          size={85}
          className={`mx-auto ${
            cancelled ? "text-gray-400" : "text-green-400"
          }`}
        />

        <p className="text-gold tracking-[0.3em] text-xs mt-6">
          VELTRIVO RESERVATIONS
        </p>

        <h1 className="font-display text-4xl md:text-6xl mt-5">
          {cancelled
            ? "Booking Cancelled"
            : "Reservation Confirmed!"}
        </h1>

        <p className="text-gray-400 mt-5">
          Thank you for exploring Veltrivo.
          Your demo reservation details are below.
        </p>

      </div>

      <section className="receipt bg-graphite border border-gold/30 p-6 md:p-10 mt-10">

        <div className="flex flex-wrap justify-between gap-5 border-b border-white/10 pb-6">

          <div>
            <h2 className="text-2xl font-bold tracking-widest">
              VELTRIVO
            </h2>

            <p className="text-gold text-xs mt-2">
              PREMIUM MOBILITY
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-xs">
              Booking Reference
            </p>

            <p className="text-gold font-bold mt-2 break-all">
              {booking.id}
            </p>
          </div>

        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-8">

          <div>
            <p className="text-gray-400 text-sm">
              Selected Vehicle
            </p>

            <h3 className="text-xl font-bold mt-2">
              {booking.carName}
            </h3>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Booking Status
            </p>

            <p className={`font-bold mt-2 ${
              cancelled ? "text-red-400" : "text-green-400"
            }`}>
              {booking.status} — Demo
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Customer
            </p>
            <p className="mt-2">
              {booking.customer.name}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Pickup City
            </p>
            <p className="mt-2">
              {booking.journey.city}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Pickup Date & Time
            </p>
            <p className="mt-2">
              {booking.journey.pickup} at{" "}
              {booking.journey.pickupTime}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Return Date
            </p>
            <p className="mt-2">
              {booking.journey.dropoff}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Rental Type
            </p>
            <p className="mt-2">
              {booking.journey.rentalType}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Rental Duration
            </p>
            <p className="mt-2">
              {booking.pricing.days} days
            </p>
          </div>

        </div>

        <div className="space-y-3 border-t border-white/10 mt-8 pt-6 text-sm">

          <div className="flex justify-between">
            <span>Base Rental</span>
            <span>
              {formatCurrency(booking.pricing.basePrice)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Chauffeur</span>
            <span>
              {formatCurrency(booking.pricing.chauffeurPrice)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Add-ons</span>
            <span>
              {formatCurrency(booking.pricing.addOnPrice)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>
            <span>
              -{formatCurrency(booking.pricing.discount)}
            </span>
          </div>

        </div>

        <div className="border-t border-white/10 mt-6 pt-6">

          <p className="text-gray-400 text-sm">
            Estimated Reservation Amount
          </p>

          <p className="text-gold text-4xl font-bold mt-3">
            {formatCurrency(booking.pricing.total)}
          </p>

          <p className="text-xs text-gray-400 mt-5">
            Demo booking receipt only. No payment collected.
            This is not a tax invoice or proof of an actual reservation.
          </p>

        </div>

      </section>

      <div className="grid sm:grid-cols-2 gap-4 mt-8 no-print">

        <button
          onClick={() => window.print()}
          className="border border-gold text-gold p-4 flex items-center justify-center gap-3"
        >
          <Printer size={20} />
          Print / Save Receipt
        </button>

        <Link
          to="/my-bookings"
          className="bg-gold text-black font-bold p-4 flex items-center justify-center gap-3"
        >
          <CalendarDays size={20} />
          My Bookings
        </Link>

      </div>

      <Link
        to="/fleet"
        className="flex items-center justify-center gap-3 text-gold mt-8 no-print"
      >
        Continue Exploring
        <ArrowRight size={18} />
      </Link>

    </main>
  );
}
