import Image from "next/image";
import { Phone } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <div className="relative flex min-h-[380px] items-center overflow-hidden rounded-lg p-8 text-white sm:min-h-[420px] sm:p-12 lg:min-h-[460px] lg:p-16">
          <Image
            src="/banner/b1.png"
            alt="Plan your next adventure"
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/2" />

          <ScrollReveal className="relative z-10 max-w-xl text-left">
            <h2 className="serif text-balance text-2xl font-semibold leading-[1.05] sm:text-3xl lg:text-4xl">
              Your next{" "}
              <span
                className="italic font-semibold"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              > <br />
                adventure
              </span>{" "}
              starts here.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/90 sm:text-lg">
              Have a destination in mind? Or just a feeling that it&apos;s time
              to go somewhere? Tell us a little about it. We&apos;ll help you
              take the first step.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-7">
              <a href="tel:+918129122957" className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  <Phone size={19} className="text-white" />
                </span>
                <span>
                  <span className="block text-sm text-white/80">
                    Call our team (8 am – 6 pm)
                  </span>
                  <span className="font-bold">+91 8129122957</span>
                </span>
              </a>
              <Button
                href="mailto:kinjal@worldofholidays.co.in"
                variant="primary"
                surface="dark"
                size="md"
              >
                Send an enquiry
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
