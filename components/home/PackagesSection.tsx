"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { packages } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function PackagesSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="packages"
      className="mx-auto max-w-screen-2xl px-6 py-24 sm:px-12 lg:px-20 lg:py-32 bg-white"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          title="Journeys worth taking."
          description="Thoughtfully planned holidays, unforgettable experiences and places you'll want to return to."
          centered={false}
        />
        <Button
          href="/packages"
          variant="secondary"
          surface="light"
          size="md"
          className="shrink-0"
        >
          View all packages <ArrowUpRight size={18} />
        </Button>
      </div>

      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-4 flex pb-2 pr-2">
          {packages.map((item) => (
            <div
              key={item.name}
              className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%]"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-brand-paper transition duration-200 hover:-translate-y-1">
                <a
                  href="/packages"
                  className="image-zoom relative block h-36 w-full overflow-hidden"
                >
                  <ImageCard src={item.image} alt={item.name} />
                </a>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A5C6D]">
                      {item.type}
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-brand-deep">
                      {item.name}
                    </h3>
                    <div className="mt-3 flex items-center gap-2 font-sans text-sm text-brand-ink">
                      <CalendarDays size={15} className="text-brand-ink" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2 pt-2">
                    <div className="font-sans">
                      <div className="flex items-center gap-2 text-xs text-[#4A5C6D]">
                        <span>Reg. {item.oldPrice}</span>
                        <span className="rounded bg-brand-blue px-1.5 py-0.5 font-bold text-white">
                          {item.discount}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-brand-ink">
                        From{" "}
                        <span className="text-lg font-extrabold text-brand-deep">
                          {item.price}
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#4A5C6D]">
                        {item.departureDate}
                      </p>
                    </div>

                    <Button
                      href="#contact"
                      variant="secondary"
                      size="sm"
                      className="shrink-0"
                    >
                      View Tour
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <Button
          type="button"
          onClick={scrollPrev}
          variant="tertiary"
          size="icon"
          aria-label="Previous packages"
        >
          <ChevronLeft size={20} />
        </Button>
        <Button
          type="button"
          onClick={scrollNext}
          variant="secondary"
          size="icon"
          aria-label="Next packages"
        >
          <ChevronRight size={20} />
        </Button>
      </div>
    </section>
  );
}
