"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { Button } from "@/components/ui/Button";

const weeklyDeals = [
  {
    title: "Maldives Calling",
    description:
      "Turquoise waters, slow mornings and an island escape worth dreaming about.",
    price: "₹69,900",
    discount: "20%",
    image: images.maldives,
    alt: "Tropical island holiday",
  },
  {
    title: "Bali Island Escape",
    description:
      "Lush rice terraces, sunset temples and warm coastal evenings.",
    price: "₹49,900",
    discount: "17%",
    image: images.bali,
    alt: "Bali island holiday",
  },
  {
    title: "Swiss Alpine Retreat",
    description:
      "Snow-dusted peaks, scenic rail journeys and serene mountain lakes.",
    price: "₹1,29,900",
    discount: "15%",
    image: images.switzerland,
    alt: "Swiss Alps holiday",
  },
];

export function WeeklyDealsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative overflow-hidden bg-brand-deep py-20 text-white lg:py-0">
      <div className="pointer-events-none absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-brand-blue/45 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[520px] w-[520px] rounded-full bg-[#030B14]/85 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#1E40AF]/25 blur-[130px]" />

      <div className="relative mx-auto grid max-w-screen-2xl items-center gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:pl-20 lg:pr-0">
        <div className="lg:col-span-5 lg:py-16">
          <h2 className="serif text-balance text-2xl font-semibold leading-[1.05] sm:text-3xl lg:text-4xl">
            Good trips.
            <br />
            <span className="italic text-white">Great deals.</span>
          </h2>
          <p className="mt-7 max-w-md text-base leading-8 text-white/90 sm:text-lg">
            A little inspiration, a little spontaneity and a lot of unforgettable
            memories. Explore our handpicked holiday deals.
          </p>
          <Button
            href="#packages"
            variant="primary"
            surface="dark"
            size="lg"
            className="mt-9"
          >
            View this week&apos;s deals <ArrowUpRight size={18} />
          </Button>
        </div>

        <div className="relative lg:col-span-7 lg:h-full">
          <div ref={emblaRef} className="overflow-hidden rounded-2xl lg:h-full lg:rounded-none">
            <div className="flex lg:h-full">
              {weeklyDeals.map((deal) => (
                <div
                  key={deal.title}
                  className="relative min-h-[380px] min-w-0 flex-[0_0_100%] bg-brand-deep sm:min-h-[420px] lg:h-full lg:min-h-[460px]"
                >
                  <div className="absolute left-6 top-6 z-10 flex h-24 w-24 rotate-[-12deg] flex-col items-center justify-center rounded-full bg-brand-yellow text-center text-brand-deep sm:left-8 sm:top-8 sm:h-28 sm:w-28">
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      SAVE UP TO
                    </span>
                    <span className="font-sans text-2xl font-bold sm:text-3xl">
                      {deal.discount}
                    </span>
                  </div>

                  <ImageCard src={deal.image} alt={deal.alt} />
                  <div className="destination-overlay absolute inset-0" />
                  <div className="absolute bottom-10 left-0 w-full p-7 sm:p-10">
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-white/90">
                      LIMITED-TIME OFFER
                    </p>
                    <h3 className="serif text-3xl font-semibold sm:text-4xl">
                      {deal.title}
                    </h3>
                    <p className="mt-3 max-w-md text-base text-white/85">
                      {deal.description}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
                      <div>
                        <span className="text-sm text-white/75">
                          Starting from
                        </span>
                        <p className="font-sans text-3xl font-bold">
                          {deal.price}
                        </p>
                      </div>
                      <Button
                        href="#contact"
                        variant="primary"
                        surface="dark"
                        size="md"
                      >
                        Grab this deal <ArrowUpRight size={18} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-4 left-6 right-6 z-20 flex items-center justify-between sm:left-10 sm:right-10">
            <div className="flex items-center gap-2">
              {weeklyDeals.map((deal, index) => (
                <button
                  key={deal.title}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Go to deal ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    selectedIndex === index
                      ? "w-7 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                variant="secondary"
                surface="dark"
                size="icon-sm"
                aria-label="Previous deal"
              >
                <ChevronLeft size={16} />
              </Button>
              <Button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                variant="secondary"
                surface="dark"
                size="icon-sm"
                aria-label="Next deal"
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
