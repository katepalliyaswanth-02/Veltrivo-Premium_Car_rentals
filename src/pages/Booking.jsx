
import { useState } from "react";
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CalendarDays,
  UserRound,
  ShieldCheck
} from "lucide-react";

import toast from "react-hot-toast";

import { cars } from "../data/cars.js";
import { useRentalStore } from "../store/useRentalStore";
import PriceCalculator from "../components/PriceCalculator";

import {
  cities,
  addOnOptions,
  getToday,
  calculatePrice,
  formatCurrency
} from "../utils/pricing";

const steps = [
  "Journey Details",
  "Customer Details",
  "Review & Confirm"
];

export default function Booking() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const addBooking = useRentalStore(
    (state) => state.addBooking
  );

  const car = cars.find(
    (item) => item.id === Number(id)
  );

  const [step, setStep] = useState(1);

  const [journey, setJourney] = useState({
    city: cities.includes(params.get("city"))
      ? params.get("city")
      : "Hyderabad",

    pickup: params.get("pickup") || "",
    dropoff: params.get("dropoff") || "",

    rentalType:
      params.get("rentalType") === "Chauffeur Driven"
        ? "Chauffeur Driven"
        : "Self Drive",

    pickupTime: "09:00",
    pickupAddress: ""
  });

  const [addOns, setAddOns] = useState([]);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    notes: ""
  });

  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!car) {
    return (
      <main className="text-center py-24">
        <h1 className="text-4xl">
          Vehicle Not Found
        </h1>

        <Link
          to="/fleet"
          className="inline-block bg-gold text-black px-6 py-3 mt-8"
        >
          Return to Fleet
        </Link>
      </main>
    );
  }

  const pricing = calculatePrice(
    car,
    journey.pickup,
    journey.dropoff,
    journey.rentalType,
    addOns
  );

  const inputClass =
    "w-full bg-obsidian border border-white/10 p-4 mt-2 outline-none focus:border-gold text-white";

  function updateJourney(e) {
    const { name, value } = e.target;

    setJourney((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function updateCustomer(e) {
    const { name, value } = e.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function toggleAddOn(id) {
    setAddOns((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function validateJourney() {
    if (!journey.pickup || !journey.dropoff) {
      toast.error("Please select rental dates.");
      return false;
    }

    if (
      journey.pickup < getToday() ||
      journey.dropoff <= journey.pickup ||
      pricing.days <= 0
    ) {
      toast.error("Please select valid rental dates.");
      return false;
    }

    if (!journey.pickupTime) {
      toast.error("Please select a pickup time.");
      return false;
    }

    if (
      journey.pickup === getToday() &&
      new Date(
        `${journey.pickup}T${journey.pickupTime}`
      ) <= new Date()
    ) {
      toast.error("Pickup time must be in the future.");
      return false;
    }

    if (journey.pickupAddress.trim().length < 5) {
      toast.error("Please enter a valid pickup address.");
      return false;
    }

    return true;
  }

  function validateCustomer() {
    if (customer.name.trim().length < 3) {
      toast.error("Please enter your full name.");
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(customer.email.trim())) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(customer.phone.trim())) {
      toast.error("Enter a valid 10-digit Indian mobile number.");
      return false;
    }

    return true;
  }

  function nextStep(e) {
    e.preventDefault();

    if (step === 1 && !validateJourney()) return;
    if (step === 2 && !validateCustomer()) return;

    setStep((previous) => previous + 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function previousStep() {
    setStep((previous) => Math.max(1, previous - 1));

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function confirmBooking(e) {
    e.preventDefault();

    if (submitting) return;

    if (!validateJourney()) {
      setStep(1);
      return;
    }

    if (!validateCustomer()) {
      setStep(2);
      return;
    }

    if (!accepted) {
      toast.error("Please acknowledge the demo booking terms.");
      return;
    }

    setSubmitting(true);

    try {
      const bookingId =
        "VLT-" + crypto.randomUUID()
          .slice(0, 12)
          .toUpperCase();

      const booking = {
        id: bookingId,
        carId: car.id,
        carName: car.name,
        carImage: car.image,
        category: car.category,
        journey: { ...journey },
        customer: { ...customer },
        addOns: [...addOns],
        pricing: { ...pricing },
        status: "Confirmed",
        createdAt: new Date().toISOString()
      };

      addBooking(booking);

      toast.success("Demo reservation confirmed!");

      navigate(`/booking-success/${bookingId}`, {
        replace: true
      });
    } catch {
      setSubmitting(false);
      toast.error("Unable to create your reservation.");
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <Link
        to={`/car/${car.id}?${params.toString()}`}
        className="inline-flex items-center gap-2 text-gold mb-8"
      >
        <ArrowLeft size={18} />
        Back to Vehicle
      </Link>

      <p className="text-gold tracking-[0.3em] text-xs">
        YOUR NEXT JOURNEY STARTS HERE
      </p>

      <h1 className="font-display text-4xl md:text-6xl mt-4">
        Reserve Your Experience
      </h1>

      <p className="text-gray-400 mt-5">
        Complete your personalized premium rental reservation.
      </p>

      <div className="grid grid-cols-3 gap-3 my-10">

        {steps.map((label, index) => (
          <div
            key={label}
            className={`border p-4 text-center ${
              step === index + 1
                ? "border-gold bg-gold/10"
                : "border-white/10 bg-graphite"
            }`}
          >

            <div
              className={`w-9 h-9 rounded-full mx-auto flex items-center justify-center font-bold ${
                step >= index + 1
                  ? "bg-gold text-black"
                  : "bg-white/10 text-gray-400"
              }`}
            >
              {step > index + 1
                ? <Check size={18} />
                : index + 1}
            </div>

            <p className="text-xs md:text-sm mt-3">
              {label}
            </p>

          </div>
        ))}

      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">

        <section className="bg-graphite border border-white/10 p-6 md:p-8">

          {step === 1 && (

            <form onSubmit={nextStep}>

              <div className="flex items-center gap-3 mb-8">
                <CalendarDays className="text-gold" />

                <h2 className="text-2xl font-bold">
                  Journey Details
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-5">

                <label className="text-sm text-gray-300">
                  Pickup City

                  <select
                    name="city"
                    value={journey.city}
                    onChange={updateJourney}
                    className={inputClass}
                  >
                    {cities.map((city) => (
                      <option key={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm text-gray-300">
                  Rental Type

                  <select
                    name="rentalType"
                    value={journey.rentalType}
                    onChange={updateJourney}
                    className={inputClass}
                  >
                    <option>Self Drive</option>
                    <option>Chauffeur Driven</option>
                  </select>
                </label>

                <label className="text-sm text-gray-300">
                  Pickup Date

                  <input
                    type="date"
                    name="pickup"
                    min={getToday()}
                    value={journey.pickup}
                    onChange={updateJourney}
                    className={inputClass}
                    required
                  />
                </label>

                <label className="text-sm text-gray-300">
                  Return Date

                  <input
                    type="date"
                    name="dropoff"
                    min={journey.pickup || getToday()}
                    value={journey.dropoff}
                    onChange={updateJourney}
                    className={inputClass}
                    required
                  />
                </label>

                <label className="text-sm text-gray-300">
                  Pickup Time

                  <input
                    type="time"
                    name="pickupTime"
                    value={journey.pickupTime}
                    onChange={updateJourney}
                    className={inputClass}
                    required
                  />
                </label>

                <label className="text-sm text-gray-300">
                  Pickup Address

                  <input
                    name="pickupAddress"
                    value={journey.pickupAddress}
                    onChange={updateJourney}
                    placeholder="Hotel, airport or sample address"
                    className={inputClass}
                    required
                  />
                </label>

              </div>

              <h3 className="text-xl font-bold mt-10 mb-5">
                Customize Your Experience
              </h3>

              <div className="space-y-4">

                {addOnOptions.map((option) => (

                  <label
                    key={option.id}
                    className={`flex items-start gap-4 border p-4 cursor-pointer ${
                      addOns.includes(option.id)
                        ? "border-gold bg-gold/5"
                        : "border-white/10"
                    }`}
                  >

                    <input
                      type="checkbox"
                      checked={addOns.includes(option.id)}
                      onChange={() => toggleAddOn(option.id)}
                      className="accent-gold mt-1 w-5 h-5"
                    />

                    <div className="flex-1">

                      <p className="font-bold">
                        {option.name}
                      </p>

                      <p className="text-gray-400 text-sm mt-2">
                        {option.description}
                      </p>

                      <p className="text-gold text-sm mt-2">
                        +{formatCurrency(option.price)}/day
                      </p>

                    </div>

                  </label>
                ))}

              </div>

              <button
                type="submit"
                className="w-full bg-gold text-black font-bold p-4 mt-8 flex items-center justify-center gap-3 hover:bg-white"
              >
                Continue to Customer Details
                <ArrowRight size={20} />
              </button>

            </form>

          )}

          {step === 2 && (

            <form onSubmit={nextStep}>

              <div className="flex items-center gap-3 mb-8">
                <UserRound className="text-gold" />

                <h2 className="text-2xl font-bold">
                  Customer Details
                </h2>
              </div>

              <div className="space-y-5">

                <label className="block text-sm text-gray-300">
                  Full Name

                  <input
                    name="name"
                    value={customer.name}
                    onChange={updateCustomer}
                    placeholder="Enter full name"
                    className={inputClass}
                    required
                  />
                </label>

                <label className="block text-sm text-gray-300">
                  Email Address

                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={updateCustomer}
                    placeholder="customer@example.com"
                    className={inputClass}
                    required
                  />
                </label>

                <label className="block text-sm text-gray-300">
                  Mobile Number (+91)

                  <input
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={updateCustomer}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={inputClass}
                    required
                  />
                </label>

                <label className="block text-sm text-gray-300">
                  Special Requirements (Optional)

                  <textarea
                    name="notes"
                    value={customer.notes}
                    onChange={updateCustomer}
                    placeholder="Additional travel requirements..."
                    rows={4}
                    className={inputClass}
                  />
                </label>

              </div>

              <p className="text-xs text-gray-400 mt-5">
                Please use sample customer information.
                This demo stores details in your browser.
              </p>

              <div className="flex gap-4 mt-8">

                <button
                  type="button"
                  onClick={previousStep}
                  className="border border-gold text-gold px-6 py-4"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-gold text-black font-bold p-4 flex items-center justify-center gap-3"
                >
                  Review Booking
                  <ArrowRight size={18} />
                </button>

              </div>

            </form>

          )}

          {step === 3 && (

            <form onSubmit={confirmBooking}>

              <div className="flex items-center gap-3 mb-8">
                <ShieldCheck className="text-gold" />

                <h2 className="text-2xl font-bold">
                  Review Your Reservation
                </h2>
              </div>

              <div className="bg-obsidian border border-white/10 p-5">

                <h3 className="text-gold font-bold mb-5">
                  Journey Information
                </h3>

                <div className="space-y-3 text-sm text-gray-300">
                  <p>Vehicle: {car.name}</p>
                  <p>City: {journey.city}</p>
                  <p>Pickup: {journey.pickup}</p>
                  <p>Return: {journey.dropoff}</p>
                  <p>Pickup Time: {journey.pickupTime}</p>
                  <p>Rental Type: {journey.rentalType}</p>
                  <p>Address: {journey.pickupAddress}</p>
                  <p>Duration: {pricing.days} days</p>

                  <p>
                    Add-ons: {
                      addOnOptions
                        .filter((item) =>
                          addOns.includes(item.id)
                        )
                        .map((item) => item.name)
                        .join(", ") || "None"
                    }
                  </p>
                </div>

              </div>

              <div className="bg-obsidian border border-white/10 p-5 mt-5">

                <h3 className="text-gold font-bold mb-5">
                  Customer Information
                </h3>

                <div className="space-y-3 text-sm text-gray-300">
                  <p>Name: {customer.name}</p>
                  <p>Email: {customer.email}</p>
                  <p>Phone: +91 {customer.phone}</p>
                  <p>Notes: {customer.notes || "None"}</p>
                </div>

              </div>

              <label className="flex items-start gap-3 mt-8 text-sm text-gray-300">

                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) =>
                    setAccepted(e.target.checked)
                  }
                  className="accent-gold mt-1 w-5 h-5"
                  required
                />

                <span>
                  I understand that this is a demonstration
                  reservation. No payment will be collected
                  and no actual vehicle will be reserved.
                </span>

              </label>

              <div className="flex gap-4 mt-8">

                <button
                  type="button"
                  onClick={previousStep}
                  className="border border-gold text-gold px-6 py-4"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-gold text-black font-bold p-4 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <Check size={20} />

                  {submitting
                    ? "Confirming..."
                    : "Confirm Demo Booking"}
                </button>

              </div>

            </form>

          )}

        </section>

        <PriceCalculator
          car={car}
          pricing={pricing}
        />

      </div>

    </main>
  );
}
