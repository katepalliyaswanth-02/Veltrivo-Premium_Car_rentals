
import {
  CarFront,
  Plane,
  BriefcaseBusiness,
  Gem,
  Map,
  UserRound
} from "lucide-react";

export const services = [
  {
    icon: CarFront,
    title: "Premium Self Drive",
    description: "Experience the freedom of driving exceptional vehicles at your own pace."
  },
  {
    icon: UserRound,
    title: "Chauffeur Driven",
    description: "Relax and enjoy personalized journeys with professional chauffeur services."
  },
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Seamless airport transportation designed for comfort and convenience."
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Mobility",
    description: "Premium transportation solutions for executives and business professionals."
  },
  {
    icon: Gem,
    title: "Wedding & Events",
    description: "Make your special occasions unforgettable with extraordinary luxury cars."
  },
  {
    icon: Map,
    title: "Luxury Road Trips",
    description: "Discover new destinations with comfort, freedom and premium performance."
  }
];

export default function ServicesSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-gold text-xs tracking-[0.3em] font-bold">
          CURATED EXPERIENCES
        </p>

        <h2 className="font-display text-4xl md:text-5xl mt-4">
          More Than Just a Rental
        </h2>

        <p className="text-gray-400 mt-5">
          Personalized mobility solutions for every occasion.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className="bg-graphite border border-white/10 p-8 hover:border-gold transition"
            >
              <Icon className="text-gold mb-6" size={36} />

              <h3 className="text-xl font-bold">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mt-4">
                {service.description}
              </p>
            </article>
          );
        })}

      </div>
    </section>
  );
}
