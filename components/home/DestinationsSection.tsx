"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const destinationColumns = Array.from(
  { length: Math.ceil(destinations.length / 2) },
  (_, index) => destinations.slice(index * 2, index * 2 + 2)
);

export function DestinationsSection() {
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
    <section className="bg-neutral-100 py-14 lg:py-20">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <ScrollReveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title="Places that stay with you."
            description="Not just places on a map. Experiences you'll remember long after you've returned."
            centered={false}
          />
          <Button
            href="#packages"
            variant="secondary"
            surface="light"
            size="md"
            className="shrink-0"
          >
            Discover more destinations
          </Button>
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <div ref={emblaRef} className="overflow-hidden">
          <div className="-ml-5 flex pb-2 pr-2">
            {destinationColumns.map((column, colIndex) => (
              <div
                key={colIndex}
                className="min-w-0 flex-[0_0_100%] pl-5 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <div className="flex flex-col gap-5">
                  {column.map((item) => (
                    <a
                      href="#packages"
                      key={item.name}
                      className="image-zoom group relative min-h-[165px] overflow-hidden rounded-lg"
                    >
                      <ImageCard src={item.image} alt={item.name} />
                      <div className="destination-overlay absolute inset-0" />
                      <div className="absolute bottom-0 left-0 p-4 text-white">
                        <h3 className="serif text-2xl font-semibold sm:text-2xl">
                          {item.name}
                        </h3>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>

        <div className="mt-8 flex justify-center gap-3">
          <Button
            type="button"
            onClick={scrollPrev}
            variant="tertiary"
            size="icon"
            aria-label="Previous destinations"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            type="button"
            onClick={scrollNext}
            variant="secondary"
            size="icon"
            aria-label="Next destinations"
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
}
