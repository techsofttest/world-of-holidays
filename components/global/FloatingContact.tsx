import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200 bg-white/95 p-1.5 shadow-lg backdrop-blur-md sm:bottom-6">
      <a
        href="tel:+918129122957"
        aria-label="Call World of Holidays"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white transition hover:bg-brand-deep"
      >
        <Phone size={18} />
      </a>
      <a
        href="https://wa.me/918129122957"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:opacity-90"
      >
        <FaWhatsapp size={22} />
      </a>
    </div>
  );
}
