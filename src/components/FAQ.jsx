
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {
    question: "How do I reserve a premium vehicle?",
    answer:
      "Explore our fleet, select your preferred vehicle, choose your rental dates and complete the reservation process."
  },

  {
    question: "Can I book a chauffeur-driven vehicle?",
    answer:
      "Yes. Select Chauffeur Driven during the booking process to include a chauffeur in your estimated rental price."
  },

  {
    question: "How does Smart Ride Match work?",
    answer:
      "Smart Ride Match evaluates your journey purpose, seating requirements and budget to recommend suitable vehicles from our fleet."
  },

  {
    question: "Can I cancel my reservation?",
    answer:
      "You can manage and cancel your demo reservations from the My Bookings page."
  },

  {
    question: "Are long-duration rental discounts available?",
    answer:
      "Our demonstration pricing includes a 10% discount on the base rental amount for reservations lasting seven days or more."
  },

  {
    question: "Can I download my booking receipt?",
    answer:
      "Yes. Open your booking confirmation and select Print / Save Receipt. You can save it as a PDF using your browser."
  },

  {
    question: "Does Veltrivo accept real payments?",
    answer:
      "This version of Veltrivo is a demonstration platform. No real payments are collected and no actual vehicles are reserved."
  }
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="border-t border-white/10 bg-obsidian py-20">

      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-12">

          <p className="text-gold text-xs tracking-[0.3em]">
            EVERYTHING YOU NEED TO KNOW
          </p>

          <h2 className="font-display text-4xl md:text-5xl mt-5">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-400 mt-5">
            Making every journey effortless.
          </p>

        </div>

        <div className="space-y-4">

          {questions.map((item, index) => (

            <article
              key={index}
              className={`border bg-graphite transition-colors ${
                active === index
                  ? "border-gold"
                  : "border-white/10"
              }`}
            >

              <button
                type="button"
                aria-expanded={active === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() =>
                  setActive(
                    active === index ? null : index
                  )
                }
                className="w-full flex items-center justify-between gap-5 text-left p-5 md:p-6"
              >

                <span className="font-semibold">
                  {item.question}
                </span>

                {active === index ? (
                  <Minus
                    className="text-gold shrink-0"
                    size={21}
                  />
                ) : (
                  <Plus
                    className="text-gold shrink-0"
                    size={21}
                  />
                )}

              </button>

              <div
                id={`faq-answer-${index}`}
                hidden={active !== index}
                className="px-6 pb-6 text-gray-400 text-sm leading-relaxed"
              >
                {item.answer}
              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
