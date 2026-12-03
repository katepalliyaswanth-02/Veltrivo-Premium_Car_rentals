
export const cities = [
  "Hyderabad",
  "Bangalore",
  "Chennai",
  "Mumbai",
  "Delhi"
];

export const addOnOptions = [
  {
    id: "protection",
    name: "Additional Protection",
    price: 499,
    description: "Additional rental protection package."
  },
  {
    id: "childSeat",
    name: "Child Safety Seat",
    price: 299,
    description: "Additional seating option for children."
  },
  {
    id: "wifi",
    name: "Portable Wi-Fi",
    price: 199,
    description: "Stay connected throughout your journey."
  }
];

export function getToday() {
  const date = new Date();

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

export function getRentalDays(pickup, dropoff) {
  if (!pickup || !dropoff) return 0;

  const start = Date.parse(`${pickup}T00:00:00Z`);
  const end = Date.parse(`${dropoff}T00:00:00Z`);

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return 0;
  }

  return Math.max(
    0,
    Math.ceil((end - start) / 86400000)
  );
}

export function calculatePrice(
  car,
  pickup,
  dropoff,
  rentalType,
  selectedAddOns = []
) {
  const days = getRentalDays(pickup, dropoff);

  const basePrice = car.price * days;

  const chauffeurPrice =
    rentalType === "Chauffeur Driven"
      ? 1500 * days
      : 0;

  const addOnPrice = addOnOptions
    .filter((option) =>
      selectedAddOns.includes(option.id)
    )
    .reduce(
      (total, option) => total + option.price * days,
      0
    );

  const subtotal =
    basePrice + chauffeurPrice + addOnPrice;

  const discount =
    days >= 7
      ? Math.round(basePrice * 0.1)
      : 0;

  const total = subtotal - discount;

  return {
    days,
    basePrice,
    chauffeurPrice,
    addOnPrice,
    subtotal,
    discount,
    total
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
