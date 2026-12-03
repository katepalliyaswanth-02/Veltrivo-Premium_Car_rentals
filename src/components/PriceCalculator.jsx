
import { Receipt, Tag } from "lucide-react";
import { formatCurrency } from "../utils/pricing";

export default function PriceCalculator({ car, pricing }) {
  return (
    <aside className="bg-graphite border border-white/10 p-6 lg:sticky lg:top-28">

      <div className="flex items-center gap-3 mb-6">
        <Receipt className="text-gold" />

        <h2 className="text-xl font-bold">
          Reservation Summary
        </h2>
      </div>

      <img
        src={car.image}
        alt={car.name}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className="w-full h-48 object-cover mb-5"
      />

      <p className="text-gold text-xs tracking-widest">
        {car.category}
      </p>

      <h3 className="text-2xl font-bold mt-2">
        {car.name}
      </h3>

      <p className="text-gray-400 text-sm mt-2">
        {formatCurrency(car.price)} / day
      </p>

      <div className="space-y-4 mt-6 pt-6 border-t border-white/10 text-sm">

        <div className="flex justify-between gap-3">
          <span className="text-gray-400">
            Rental Duration
          </span>
          <span>{pricing.days} days</span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-gray-400">
            Base Rental
          </span>
          <span>
            {formatCurrency(pricing.basePrice)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-gray-400">
            Chauffeur
          </span>
          <span>
            {formatCurrency(pricing.chauffeurPrice)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-gray-400">
            Additional Services
          </span>
          <span>
            {formatCurrency(pricing.addOnPrice)}
          </span>
        </div>

        {pricing.discount > 0 && (
          <div className="flex justify-between gap-3 text-green-400">
            <span>Long Rental Discount</span>
            <span>
              -{formatCurrency(pricing.discount)}
            </span>
          </div>
        )}

      </div>

      <div className="border-t border-white/10 mt-6 pt-6">

        <p className="text-gray-400 text-sm">
          Estimated Total
        </p>

        <p className="text-gold text-4xl font-bold mt-2">
          {formatCurrency(pricing.total)}
        </p>

      </div>

      {pricing.days >= 7 && (
        <div className="flex gap-3 bg-green-500/10 border border-green-500/20 p-4 mt-6 text-green-400 text-sm">

          <Tag size={20} />

          <p>
            You unlocked a 10% long-duration rental discount!
          </p>

        </div>
      )}

      <p className="text-xs text-gray-400 leading-relaxed mt-6">
        Demonstration estimate. Taxes, security deposits,
        fuel and other commercial charges are not included.
      </p>

    </aside>
  );
}
