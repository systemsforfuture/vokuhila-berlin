"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "./motion-wrapper";

const images = [
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
    alt: "Barber cutting hair",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
    alt: "Classic barbershop chair",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80",
    alt: "Beard trim close-up",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80",
    alt: "Barbershop interior moody",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
    alt: "Hair styling products",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=600&q=80",
    alt: "Barber at work",
    span: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="galerie" className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#C6A55C] tracking-[0.3em] uppercase text-sm mb-4">
            Einblicke
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Unsere <span className="text-gold-gradient">Galerie</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </MotionWrapper>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/30 transition-all duration-500" />
              {/* Gold border on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#C6A55C]/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
