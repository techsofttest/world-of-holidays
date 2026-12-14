import Image from "next/image";
import { Phone, Send } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <div className="relative overflow-hidden rounded-3xl p-8 text-white sm:p-12 lg:p-16">
          <Image
            src="/banner/b1.png"
            alt="Plan your next adventure"
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />

          <div className="relative z-10 max-w-xl text-left">
            <h2 className="serif text-balance text-2xl font-semibold leading-[1.05] sm:text-3xl lg:text-4xl">
              Your next adventure{" "}
              <span className="italic text-white">starts here.</span>
            </h2>
            <p className="mt-5 text-base leading-7 text-white/90 sm:text-lg">
              Have a destination in mind? Or just a feeling that it&apos;s time
              to go somewhere? Tell us a little about it. We&apos;ll help you
              take the first step.
            </p>

            <div className="mt-8 flex flex-wrap gap-7">
              <a href="tel:+910000000000" className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  <Phone size={19} className="text-white" />
                </span>
                <span>
                  <span className="block text-sm text-white/80">
                    Call our team
                  </span>
                  <span className="font-bold">+91 00000 00000</span>
                </span>
              </a>
              <a
                href="mailto:hello@worldofholidays.co.in"
                className="flex items-center gap-3"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  <Send size={19} className="text-white" />
                </span>
                <span>
                  <span className="block text-sm text-white/80">
                    Write to us
                  </span>
                  <span className="font-bold">Send an enquiry</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
