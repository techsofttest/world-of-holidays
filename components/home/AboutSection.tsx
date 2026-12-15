"use client";

import { useEffect, useState } from "react";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const aboutImages = [
  { src: "/about/b1.jpg", alt: "World of Holidays curated travel experience" },
  { src: "/about/b2.jpg", alt: "World of Holidays memorable journeys" },
];

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % aboutImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="bg-white py-14 text-[#1E293B] lg:py-20"
    >
      <div className="mx-auto grid max-w-screen-2xl items-center gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="relative lg:col-span-6">
          <div className="relative h-[360px] overflow-hidden rounded-lg sm:h-[420px]">
            {aboutImages.map((img, index) => (
              <div
                key={img.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
              >
                <ImageCard src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>
          <div className="absolute bottom-5 right-5 max-w-[240px] rounded-md border border-slate-200 bg-white p-5 text-[#1E293B] shadow-lg">
            <span
              className="italic text-2xl font-bold text-[#0284C7]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              More than
            </span>
            <p className="mt-0.5 font-sans text-2xl font-bold text-[#0284C7]">
              Just a holiday...
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <SectionHeading
            title="The Ideal Mix of Customized Personal & Group Service"
            description="As a Dubai-based DMC and a division of Haryard Tours with over 15 years in the international market, World of Holidays delivers memorable, personalized leisure and business travel across domestic and international destinations."
            centered={false}
          />

          <p className="mt-5 max-w-xl text-base leading-7 text-[#475569]">
            Whether booking online or directly with our experienced
            consultants, we collaborate with you to craft hassle-free,
            cost-optimized journeys.
          </p>

          <Button
            href="#contact"
            variant="primary"
            size="lg"
            className="mt-8"
          >
            Get to know us
          </Button>
        </div>
      </div>
    </section>
  );
}
