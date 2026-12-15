"use client";

import Image from "next/image";
import { Globe2, Heart, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-neutral-900 text-white">
      <ScrollReveal className="mx-auto max-w-screen-2xl px-6 pb-10 pt-14 sm:px-12 lg:px-20">
        {/* TOP ROW: TRUST + NEWSLETTER */}
        {/* <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-xs font-bold uppercase tracking-wide text-white">
              BOOK WITH CONFIDENCE
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
              Every journey with World of Holidays is backed by transparent
              pricing, verified stays, and dedicated support from start to
              finish.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-white/85">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={24} className="text-white" />
                <span className="text-xs font-bold uppercase tracking-wide">
                  100% Protected
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe2 size={24} className="text-white" />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Global Partners
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Heart size={24} className="text-white" />
                <span className="text-xs font-bold uppercase tracking-wide">
                  24/7 Support
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-xs font-bold uppercase tracking-wide text-white">
              PLAN YOUR NEXT TRIP
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Leave your details and our travel team will get back to you.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const message = `Hello World of Holidays! I would like to plan a trip.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nDestination: ${data.get("destination")}`;
                window.open(
                  `https://wa.me/910000000000?text=${encodeURIComponent(message)}`,
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              className="mt-5 grid gap-3 sm:grid-cols-3"
            >
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="h-12 rounded-md bg-white px-4 text-sm text-brand-deep outline-none placeholder:text-brand-muted focus:ring-2 focus:ring-brand-blue"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone number"
                className="h-12 rounded-md bg-white px-4 text-sm text-brand-deep outline-none placeholder:text-brand-muted focus:ring-2 focus:ring-brand-blue"
              />
              <div className="flex gap-3">
                <input
                  type="text"
                  name="destination"
                  placeholder="Destination"
                  className="h-12 min-w-0 flex-1 rounded-md bg-white px-4 text-sm text-brand-deep outline-none placeholder:text-brand-muted focus:ring-2 focus:ring-brand-blue"
                />
                <Button
                  type="submit"
                  variant="primary"
                  surface="dark"
                  size="md"
                  className="h-12 shrink-0 px-5"
                >
                  Send
                </Button>
              </div>
            </form>
          </div>
        </div> */}

        {/* MIDDLE ROW: BRAND INFO + 4 LINK COLUMNS */}
        <div className="grid gap-12 border-b border-white/15 py-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <div>
              <Image
                src="/logo/logo.png"
                alt="World of Holidays"
                width={260}
                height={96}
                unoptimized
                className="w-48 w-auto object-contain sm:w-82"
              />
              <p className="mt-1 max-w-md text-sm leading-relaxed text-white/85">
                Travelling with World of Holidays means more than ticking
                places off a list—it means meaningful journeys, local
                connections, and memories that stay with you.
              </p>
              <Button
                href="#about"
                variant="secondary"
                surface="dark"
                size="sm"
                className="mt-4"
              >
                Learn More
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wide text-white">
                ABOUT
              </h4>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <a href="#about" className="hover:text-white">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#categories" className="hover:text-white">
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white">
                    Photo Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wide text-white">
                PACKAGES
              </h4>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <a href="#packages" className="hover:text-white">
                    Dubai Holidays
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Kerala Holidays
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    International Tours
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Pilgrim Tours
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Family Holidays
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wide text-white">
                CUSTOMERS
              </h4>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  <a
                    href="https://wa.me/910000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Plan My Trip
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms &amp; Conditions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wide text-white">
                CONTACT
              </h4>
              <ul className="space-y-3 text-sm text-white/85">
                <li>
                  World of Holidays, Athanattu, 01st Floor, 207/A, Elookkara,
                  Aluva, Nr.Cochin Airport, Kochi Kerala, 683110
                </li>
                <li className="text-xs text-white/75">
                  Working hours: 8 am – 6 pm
                </li>
                <li>
                  <a href="tel:00914844015893" className="block hover:text-white">
                    00914844015893
                  </a>
                  <a href="tel:+918129122957" className="block hover:text-white">
                    +91 8129122957
                  </a>
                  <a href="tel:00918454967235" className="block hover:text-white">
                    00918454967235
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:kinjal@worldofholidays.co.in"
                    className="block whitespace-nowrap hover:text-white"
                  >
                    kinjal@worldofholidays.co.in
                  </a>
                  <a
                    href="mailto:shanavas@worldofholidays.co.in"
                    className="block whitespace-nowrap hover:text-white"
                  >
                    shanavas@worldofholidays.co.in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: COPYRIGHT + SOCIALS */}
        <div className="flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
            <p>© 2026 World of Holidays. All rights reserved.</p>
            <a
              href="https://www.techsoftweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-colors hover:text-white hover:underline underline-offset-4"
            >
              Web Design Company Techsoft
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-brand-blue hover:bg-brand-blue"
            >
              <FaFacebookF size={16} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-brand-blue hover:bg-brand-blue"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-brand-blue hover:bg-brand-blue"
            >
              <FaYoutube size={16} />
            </a>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
