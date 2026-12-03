
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  CarFront,
  Receipt,
  XCircle,
  Trash2
} from "lucide-react";

import toast from "react-hot-toast";

import { useRentalStore } from "../store/useRentalStore";
import { formatCurrency } from "../utils/pricing";

export default function MyBookings() {
  const {
    bookings,
    cancelBooking,
    deleteBooking
  } = useRentalStore();

  const [filter, setFilter] = useState("All");

  const filteredBookings = bookings.filter(
    (booking) =>
      filter === "All" || booking.status === filter
  );

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  function handleCancel(id) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this demo reservation?"
    );

    if (confirmed) {
      cancelBooking(id);
      toast.success("Reservation cancelled.");
    }
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Permanently remove this booking from your browser?"
    );

    if (confirmed) {
      deleteBooking(id);
      toast.success("Booking removed.");
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-[70vh]">

      <p className="text-gold tracking-[0.3em] text-xs">
        YOUR PREMIUM JOURNEYS
      </p>

      <h1 className="font-display text-5xl md:text-6xl mt-5">
        My Bookings
      </h1>

      <p className="text-gray-400 mt-5">
        View and manage your Veltrivo demo reservations.
      </p>

      <div className="grid grid-cols-3 gap-4 mt-10">

        {[
          {
            title: "Total Bookings",
            value: bookings.length
          },
          {
            title: "Confirmed",
            value: confirmedCount
          },
          {
            title: "Cancelled",
            value: cancelledCount
          }
        ].map((item) => (

          <div
            key={item.title}
            className="bg-graphite border border-white/10 p-4 md:p-6"
          >
            <p className="text-gray-400 text-xs md:text-sm">
              {item.title}
            </p>

            <p className="text-gold text-3xl md:text-4xl font-bold mt-3">
              {item.value}
            </p>
          </div>

        ))}

      </div>

      <div className="flex flex-wrap gap-3 my-8">

        {["All", "Confirmed", "Cancelled"].map((item) => (

          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`px-5 py-3 text-sm font-semibold border ${
              filter === item
                ? "bg-gold text-black border-gold"
                : "border-white/10 text-gray-300"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      {filteredBookings.length === 0 ? (

        <div className="text-center py-20">

          <CalendarDays
            size={70}
            className="text-gold mx-auto"
          />

          <h2 className="text-3xl mt-6">
            No Reservations Found
          </h2>

          <p className="text-gray-400 mt-4">
            Explore our premium collection and plan your journey.
          </p>

          <Link
            to="/fleet"
            className="inline-block bg-gold text-black font-bold px-7 py-4 mt-8"
          >
            Explore Fleet
          </Link>

        </div>

      ) : (

        <div className="space-y-6">

          {filteredBookings.map((booking) => (

            <article
              key={booking.id}
              className="bg-graphite border border-white/10 p-5 md:p-6"
            >

              <div className="grid md:grid-cols-[240px_1fr] gap-6">

                <div className="bg-obsidian min-h-44 flex items-center justify-center relative">

                  <CarFront
                    size={60}
                    className="text-gray-600"
                  />

                  <img
                    src={booking.carImage}
                    alt={booking.carName}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                </div>

                <div>

                  <div className="flex flex-wrap justify-between gap-3">

                    <div>

                      <p className="text-gold text-xs break-all">
                        {booking.id}
                      </p>

                      <h2 className="text-2xl font-bold mt-2">
                        {booking.carName}
                      </h2>

                    </div>

                    <span className={`h-fit px-3 py-2 text-xs ${
                      booking.status === "Confirmed"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}>
                      {booking.status}
                    </span>

                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mt-5 text-sm text-gray-300">

                    <p className="flex items-center gap-2">
                      <MapPin size={17} className="text-gold" />
                      {booking.journey.city}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-gold" />
                      {booking.pricing.days} days
                    </p>

                    <p>
                      Pickup: {booking.journey.pickup}
                    </p>

                    <p>
                      Return: {booking.journey.dropoff}
                    </p>

                    <p>
                      {booking.journey.rentalType}
                    </p>

                    <p>
                      Customer: {booking.customer.name}
                    </p>

                  </div>

                  <p className="text-gold text-2xl font-bold mt-5">
                    {formatCurrency(booking.pricing.total)}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-6">

                    <Link
                      to={`/booking-success/${booking.id}`}
                      className="flex items-center gap-2 border border-gold text-gold px-4 py-3 text-sm"
                    >
                      <Receipt size={17} />
                      View Receipt
                    </Link>

                    {booking.status === "Confirmed" ? (

                      <button
                        onClick={() => handleCancel(booking.id)}
                        className="flex items-center gap-2 border border-red-500/30 text-red-400 px-4 py-3 text-sm"
                      >
                        <XCircle size={17} />
                        Cancel Booking
                      </button>

                    ) : (

                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="flex items-center gap-2 text-red-400 px-4 py-3 text-sm"
                      >
                        <Trash2 size={17} />
                        Delete Record
                      </button>

                    )}

                  </div>

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </main>
  );
}
