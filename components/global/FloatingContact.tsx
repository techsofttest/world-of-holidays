import { MessageCircle, Phone } from "lucide-react";

export function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-8 sm:right-8">
      <a
        href="tel:+910000000000"
        aria-label="Call World of Holidays"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg transition hover:scale-110 hover:bg-brand-orange"
      >
        <Phone size={20} />
      </a>
      <a
        href="https://wa.me/910000000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
      >
        <MessageCircle size={25} />
      </a>
    </div>
  );
}
