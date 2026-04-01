"use client";

import MotionWrapper, { StaggerContainer, StaggerItem } from "./motion-wrapper";

const reviews = [
  {
    name: "Thomas K.",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Bester Barber in Berlin! Marco hat meinen Bart perfekt getrimmt. Atmosphäre top, Preis fair. Komme definitiv wieder.",
  },
  {
    name: "Sarah M.",
    date: "vor 1 Monat",
    stars: 5,
    text: "Habe meinen Freund hierhin geschickt und er kam wie ein neuer Mensch zurück. Absolute Empfehlung für alle die Wert auf Qualität legen.",
  },
  {
    name: "Jan P.",
    date: "vor 3 Wochen",
    stars: 5,
    text: "Das Komplett-Paket ist jeden Cent wert. Hot Towel Treatment ist unglaublich entspannend. Fühlt sich an wie ein Mini-Urlaub.",
  },
  {
    name: "Michael R.",
    date: "vor 1 Woche",
    stars: 5,
    text: "Endlich ein Friseur der zuhört! Leo hat genau verstanden was ich wollte. Perfekter Fade, saubere Linien. 10/10.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#C6A55C]">★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="bewertungen" className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#C6A55C] tracking-[0.3em] uppercase text-sm mb-4">
            Kundenstimmen
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Was unsere <span className="text-gold-gradient">Kunden</span> sagen
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />

          {/* Google Rating Badge */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="flex gap-0.5 text-[#C6A55C] text-xl">★★★★★</div>
            <span className="text-[#F5F5F5] font-semibold">4.9</span>
            <span className="text-[#888]">auf Google</span>
            <span className="text-[#888]">•</span>
            <span className="text-[#888]">127 Bewertungen</span>
          </div>
        </MotionWrapper>

        {/* Review Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.12}>
          {reviews.map((review) => (
            <StaggerItem key={review.name}>
              <div className="p-8 bg-[#141414] border border-[#1E1E1E] hover:border-[#C6A55C]/20 transition-all duration-500">
                {/* Stars + Date */}
                <div className="flex items-center justify-between mb-4">
                  <Stars count={review.stars} />
                  <span className="text-[#666] text-xs">{review.date}</span>
                </div>

                {/* Quote */}
                <p className="text-[#CCCCCC] leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C6A55C]/10 flex items-center justify-center">
                    <span className="text-[#C6A55C] font-semibold text-sm">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-medium text-sm">{review.name}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
