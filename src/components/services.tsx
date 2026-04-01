"use client";

import MotionWrapper, { StaggerContainer, StaggerItem } from "./motion-wrapper";

const services = [
  {
    icon: "✂️",
    title: "Herrenhaarschnitt",
    description: "Klassischer oder moderner Schnitt, perfekt auf dein Gesicht abgestimmt.",
    price: "35",
  },
  {
    icon: "🪒",
    title: "Bart-Trimm & Styling",
    description: "Präzise Bartpflege mit heißem Handtuch und Premium-Ölen.",
    price: "20",
  },
  {
    icon: "💈",
    title: "Komplett-Paket",
    description: "Haarschnitt + Bart + Augenbrauen + Hot Towel Treatment.",
    price: "50",
  },
  {
    icon: "👦",
    title: "Kids Cut",
    description: "Entspannter Haarschnitt für die Kleinen in cooler Atmosphäre.",
    price: "25",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#C6A55C] tracking-[0.3em] uppercase text-sm mb-4">
            Was wir bieten
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Unsere <span className="text-gold-gradient">Services</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </MotionWrapper>

        {/* Service Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.15}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div className="group p-8 bg-[#141414] border border-[#1E1E1E] hover:border-[#C6A55C]/30 transition-all duration-500 h-full">
                {/* Icon */}
                <div className="text-4xl mb-6">{service.icon}</div>

                {/* Title */}
                <h3 className="font-[var(--font-playfair)] text-xl font-semibold mb-3 group-hover:text-[#C6A55C] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#888] text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1">
                  <span className="text-[#C6A55C] text-2xl font-[var(--font-playfair)] font-bold">
                    {service.price}
                  </span>
                  <span className="text-[#888] text-sm">EUR</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
