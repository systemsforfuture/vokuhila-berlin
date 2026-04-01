"use client";

import MotionWrapper from "./motion-wrapper";

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#C6A55C] tracking-[0.3em] uppercase text-sm mb-4">
            Besuche Uns
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Termin <span className="text-gold-gradient">Buchen</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <MotionWrapper animation="slideLeft">
            <div className="space-y-8">
              {/* Address */}
              <div>
                <h3 className="text-[#C6A55C] tracking-[0.2em] uppercase text-xs mb-3">
                  Adresse
                </h3>
                <p className="text-[#CCCCCC]">
                  Kastanienallee 42
                  <br />
                  10435 Berlin Prenzlauer Berg
                </p>
              </div>

              {/* Phone */}
              <div>
                <h3 className="text-[#C6A55C] tracking-[0.2em] uppercase text-xs mb-3">
                  Telefon
                </h3>
                <a
                  href="tel:+4930123456789"
                  className="text-[#F5F5F5] text-2xl font-[var(--font-playfair)] hover:text-[#C6A55C] transition-colors duration-300"
                >
                  030 / 123 456 789
                </a>
              </div>

              {/* Hours */}
              <div>
                <h3 className="text-[#C6A55C] tracking-[0.2em] uppercase text-xs mb-3">
                  Öffnungszeiten
                </h3>
                <div className="space-y-2 text-[#CCCCCC]">
                  <div className="flex justify-between max-w-xs">
                    <span>Mo — Fr</span>
                    <span>09:00 — 20:00</span>
                  </div>
                  <div className="flex justify-between max-w-xs">
                    <span>Samstag</span>
                    <span>10:00 — 18:00</span>
                  </div>
                  <div className="flex justify-between max-w-xs">
                    <span>Sonntag</span>
                    <span className="text-[#888]">Geschlossen</span>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-[#C6A55C] tracking-[0.2em] uppercase text-xs mb-3">
                  Social Media
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 border border-[#1E1E1E] flex items-center justify-center text-[#888] hover:border-[#C6A55C] hover:text-[#C6A55C] transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 border border-[#1E1E1E] flex items-center justify-center text-[#888] hover:border-[#C6A55C] hover:text-[#C6A55C] transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Right: Map */}
          <MotionWrapper animation="slideRight">
            <div className="h-full min-h-[400px] bg-[#141414] border border-[#1E1E1E] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.1!2d13.4050!3d52.5350!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zKastanienallee+42+Berlin!5e0!3m2!1sde!2sde!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(20%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Standort Friseur Vokuhila Berlin"
              />
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
