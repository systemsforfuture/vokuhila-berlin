"use client";

import MotionWrapper, { StaggerContainer, StaggerItem } from "./motion-wrapper";

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.848 8.25l1.536.887M7.848 8.25a3 3 0 11-5.196-3 3 3 0 015.196 3zm1.536.887a2.165 2.165 0 011.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 11-5.196 3 3 3 0 015.196-3zm1.536-.887a2.165 2.165 0 001.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863l2.077-1.199m0-3.328a4.323 4.323 0 012.068-1.379l5.325-1.628a4.5 4.5 0 012.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.331 4.331 0 0010.607 12m3.736 0l7.794 4.5-.802.215a4.5 4.5 0 01-2.48-.043l-5.326-1.629a4.324 4.324 0 01-2.068-1.379M14.343 12l-2.882 1.664" />
      </svg>
    ),
    title: "Herrenhaarschnitt",
    description: "Klassischer oder moderner Schnitt — perfekt auf deine Gesichtsform abgestimmt. Inkl. Waschen und Styling.",
    price: "35",
    duration: "45 Min",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "Bart-Trimm & Styling",
    description: "Präzise Bartpflege mit heißem Handtuch, Premium-Ölen und Konturschnitt. Dein Bart in Bestform.",
    price: "20",
    duration: "30 Min",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "Komplett-Paket",
    description: "Das volle Programm: Haarschnitt, Bart, Augenbrauen, Hot Towel Treatment und Styling. Unser Bestseller.",
    price: "50",
    duration: "75 Min",
    popular: true,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    title: "Kids Cut",
    description: "Entspannter Haarschnitt für die Kleinen in cooler Atmosphäre. Geduld und gute Laune inklusive.",
    price: "25",
    duration: "30 Min",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#C6A55C] tracking-[0.3em] uppercase text-sm mb-4">
            Was wir bieten
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Unsere <span className="text-gold-gradient">Services</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </MotionWrapper>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.15}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div className={`group relative p-8 bg-[#141414] border transition-all duration-500 h-full ${
                service.popular
                  ? "border-[#C6A55C]/40 gold-glow"
                  : "border-[#1E1E1E] hover:border-[#C6A55C]/30"
              }`}>
                {/* Popular badge */}
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#C6A55C] text-[#0A0A0A] text-[10px] font-bold tracking-[0.2em] uppercase">
                    Bestseller
                  </div>
                )}

                {/* Icon */}
                <div className="text-[#C6A55C] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="font-[var(--font-playfair)] text-xl font-semibold mb-2 group-hover:text-[#C6A55C] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Duration */}
                <p className="text-[#666] text-xs tracking-wider uppercase mb-4">
                  {service.duration}
                </p>

                {/* Description */}
                <p className="text-[#888] text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mt-auto">
                  <span className="text-[#C6A55C] text-3xl font-[var(--font-playfair)] font-bold">
                    {service.price}
                  </span>
                  <span className="text-[#666] text-sm">EUR</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
