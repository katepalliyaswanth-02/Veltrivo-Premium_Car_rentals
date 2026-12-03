
import { Gem, Target, HeartHandshake } from "lucide-react";

export default function About() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-24">

      <p className="text-gold tracking-[0.3em] text-xs">
        THE VELTRIVO STORY
      </p>

      <h1 className="font-display text-5xl md:text-7xl mt-5">
        Beyond the Drive.
      </h1>

      <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mt-8">
        Veltrivo represents a modern vision of premium mobility.
        Our concept brings together exceptional automobiles,
        thoughtful service and seamless digital experiences.
        We believe every journey should be as memorable as
        the destination itself.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-16">

        {[
          {
            icon: Target,
            title: "Our Mission",
            text: "Make premium mobility effortless, transparent and memorable."
          },
          {
            icon: Gem,
            title: "Our Vision",
            text: "Redefine luxury travel through innovation and exceptional experiences."
          },
          {
            icon: HeartHandshake,
            title: "Our Values",
            text: "Quality, integrity, comfort and customer-focused service."
          }
        ].map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="bg-graphite border border-white/10 p-8"
            >
              <Icon className="text-gold" size={38} />

              <h2 className="text-2xl font-bold mt-5">
                {item.title}
              </h2>

              <p className="text-gray-400 mt-4 leading-relaxed">
                {item.text}
              </p>
            </article>
          );
        })}

      </div>
    </main>
  );
}
