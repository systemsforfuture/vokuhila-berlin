import MotionWrapper from "./motion-wrapper";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#1E1E1E]">
      {/* CTA Banner */}
      <MotionWrapper>
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl font-bold mb-4">
            Bereit für deinen neuen <span className="text-gold-gradient">Look</span>?
          </h2>
          <p className="text-[#888] mb-8">
            Buche jetzt deinen Termin und erlebe Premium Barbering in Berlin.
          </p>
          <a
            href="tel:+4930123456789"
            className="inline-block px-10 py-4 bg-[#C6A55C] text-[#0A0A0A] font-semibold tracking-wider uppercase text-sm hover:bg-[#D4B76A] transition-all duration-300 gold-glow-hover"
          >
            030 / 123 456 789
          </a>
        </div>
      </MotionWrapper>

      <div className="divider-gold" />

      {/* Bottom */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="font-[var(--font-playfair)] text-xl tracking-wide">
            <span className="text-[#C6A55C]">VOKU</span>
            <span className="text-[#F5F5F5]">HILA</span>
          </div>

          {/* Legal Links */}
          <div className="flex gap-6">
            <a href="#" className="text-[#666] text-sm hover:text-[#C6A55C] transition-colors">
              Impressum
            </a>
            <a href="#" className="text-[#666] text-sm hover:text-[#C6A55C] transition-colors">
              Datenschutz
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[#444] text-xs">
            © {new Date().getFullYear()} Friseur Vokuhila Berlin. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
