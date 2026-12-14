"use client";

import { ArrowUpRight, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-deep py-14 text-white lg:py-20"
    >
      <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="absolute -right-20 top-12 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="relative mx-auto grid max-w-screen-2xl gap-14 px-6 sm:px-12 lg:grid-cols-12 lg:gap-20 lg:px-20">
        <div className="lg:col-span-6">
          <h2 className="serif text-balance text-2xl font-semibold leading-[1.05] sm:text-3xl lg:text-4xl">
            Your next
            <br />
            adventure
            <br />
            <span className="italic text-white">starts here.</span>
          </h2>
          <p className="mt-7 max-w-lg text-base leading-8 text-white/90 sm:text-lg">
            Have a destination in mind? Or just a feeling that it&apos;s time to
            go somewhere? Tell us a little about it. We&apos;ll help you take
            the first step.
          </p>

          <div className="mt-10 flex flex-wrap gap-7">
            <a href="tel:+910000000000" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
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
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <Send size={19} className="text-white" />
              </span>
              <span>
                <span className="block text-sm text-white/80">Write to us</span>
                <span className="font-bold">Send an enquiry</span>
              </span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-7 text-brand-deep sm:p-10 lg:col-span-6">
          <h3 className="serif text-xl font-semibold sm:text-2xl">
            Let&apos;s make it happen.
          </h3>
          <p className="mt-3 text-sm leading-6 text-[#4A5C6D]">
            Share a few details and our travel team will help you plan your
            journey.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const message = `Hello World of Holidays! I would like to plan a trip.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nDestination: ${data.get("destination")}\nTravel date: ${data.get("date")}\nMessage: ${data.get("message")}`;
              window.open(
                `https://wa.me/910000000000?text=${encodeURIComponent(message)}`,
                "_blank",
                "noopener,noreferrer"
              );
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-brand-paper px-4 py-4 text-sm text-brand-deep outline-none transition placeholder:text-[#4A5C6D] focus:ring-2 focus:ring-brand-orange"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-bold">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+91"
                  className="w-full rounded-xl bg-brand-paper px-4 py-4 text-sm text-brand-deep outline-none transition placeholder:text-[#4A5C6D] focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="destination"
                  className="mb-2 block text-sm font-bold"
                >
                  Where to?
                </label>
                <select
                  id="destination"
                  name="destination"
                  required
                  className="w-full rounded-xl bg-brand-paper px-4 py-4 text-sm text-brand-deep outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  <option value="">Choose destination</option>
                  <option>Dubai</option>
                  <option>South India</option>
                  <option>International</option>
                  <option>Pilgrim Tours</option>
                  <option>Not decided yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="date" className="mb-2 block text-sm font-bold">
                  Travel date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  className="w-full rounded-xl bg-brand-paper px-4 py-4 text-sm text-brand-deep outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-bold">
                Tell us what you&apos;re dreaming of
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Number of travellers, places you want to explore..."
                className="w-full resize-none rounded-xl bg-brand-paper px-4 py-4 text-sm text-brand-deep outline-none placeholder:text-[#4A5C6D] focus:ring-2 focus:ring-brand-orange"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="group w-full"
            >
              Send enquiry on WhatsApp
              <ArrowUpRight
                size={19}
                className="transition group-hover:rotate-45"
              />
            </Button>
            <p className="text-center text-xs text-[#4A5C6D]">
              No commitment. Just the beginning of a great journey.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
