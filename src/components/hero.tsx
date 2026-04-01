"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1585747860019-8e8ef1e6c3bb?w=1920&q=80"
          alt="Premium Barbershop Interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/50 to-[#0A0A0A]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-[#C6A55C] mx-auto mb-8"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[#C6A55C] tracking-[0.3em] uppercase text-sm mb-6"
        >
          Premium Barber &amp; Styling
        </motion.p>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-[var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.1]"
        >
          <span className="text-gold-gradient">Friseur</span>
          <br />
          <span className="text-[#F5F5F5]">Vokuhila</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-[#888] text-lg md:text-xl max-w-xl mx-auto mb-10 font-light"
        >
          Dein exklusiver Barber-Salon im Herzen von Berlin.
          <br className="hidden md:block" />
          Meisterhafte Schnitte. Zeitloses Styling.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#kontakt"
            className="px-10 py-4 bg-[#C6A55C] text-[#0A0A0A] font-semibold tracking-wider uppercase text-sm hover:bg-[#D4B76A] transition-all duration-300 gold-glow-hover"
          >
            Termin Buchen
          </a>
          <a
            href="#services"
            className="px-10 py-4 border border-[#C6A55C]/30 text-[#C6A55C] font-medium tracking-wider uppercase text-sm hover:border-[#C6A55C] hover:bg-[#C6A55C]/5 transition-all duration-300"
          >
            Unsere Services
          </a>
        </motion.div>

        {/* Decorative line bottom */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ duration: 1, delay: 1.3 }}
          className="h-[1px] bg-[#C6A55C] mx-auto mt-12"
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#888] text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[1px] h-8 bg-gradient-to-b from-[#C6A55C] to-transparent"
        />
      </motion.div>
    </section>
  );
}
