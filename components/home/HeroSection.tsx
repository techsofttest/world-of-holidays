"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SearchBarSection } from "@/components/home/SearchBarSection";

const heroImages = [
  { src: "/hero-sec/dubai.jpg", alt: "Dubai skyline" },
  { src: "/hero-sec/south-india1.jpg", alt: "South India backwaters" },
  { src: "/hero-sec/dubai2.png", alt: "Dubai desert and city" },
  { src: "/hero-sec/south-india2.jpg", alt: "South India hills" },
  { src: "/hero-sec/dubai3.png", alt: "Dubai architecture" },
  { src: "/hero-sec/south-india4.png", alt: "South India heritage" },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white py-4">
      <div className="mx-auto max-w-screen-2xl px-3 sm:px-5 lg:px-6">
        <div className="relative flex min-h-[440px] items-center rounded-xl bg-[#0F172A] sm:min-h-[480px] lg:min-h-[520px]">
          <div className="absolute inset-0 overflow-hidden rounded-xl">
        {heroImages.map((img, index) => (
          <div
            key={img.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={index === 0}
              unoptimized
              className="object-cover"
            />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0284C7]/85 via-[#0369A1]/45 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-6 py-10 text-left sm:px-12 sm:py-12 lg:px-20">
        <div className="max-w-3xl">
          <h1 className="serif text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-3xl lg:text-4xl">
            Cherish your{" "}
            <span
              className="italic font-semibold"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              unforgettable
            </span>
            <br /> moments with us.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-6 text-white/90 sm:text-base">
            Explore handpicked domestic escapes and international <br />holidays with
            transparent pricing and dedicated support.
          </p>
        </div>

        <SearchBarSection />
      </div>
        </div>
      </div>
    </section>
  );
}
