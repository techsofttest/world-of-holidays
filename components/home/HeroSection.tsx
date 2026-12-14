"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SearchBarSection } from "@/components/home/SearchBarSection";

const heroImages = [
  { src: "/hero/dubai.jpg", alt: "Dubai skyline" },
  { src: "/hero/south-india1.jpg", alt: "South India backwaters" },
  { src: "/hero/dubai2.jpg", alt: "Dubai desert and city" },
  { src: "/hero/south-india2.jpg", alt: "South India hills" },
  { src: "/hero/dubai3.jpg", alt: "Dubai architecture" },
  { src: "/hero/south-india4.jpg", alt: "South India heritage" },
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
    <section className="relative flex min-h-[640px] items-start bg-brand-deep sm:min-h-[700px] lg:min-h-[760px]">
      <div className="absolute inset-0 overflow-hidden">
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
        <div className="hero-gradient pointer-events-none absolute inset-0" />
        <div className="hero-bottom-gradient pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#051422_0%,rgba(5,20,34,0.75)_20%,transparent_50%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-6 pb-24 pt-24 text-center sm:px-12 sm:pt-28 lg:px-20 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="serif text-balance text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            The world is <span className="italic">waiting</span> for you.
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-white/90">
            Thoughtfully curated holidays and journeys worth remembering.
          </p>
        </div>

        <SearchBarSection />
      </div>
    </section>
  );
}
