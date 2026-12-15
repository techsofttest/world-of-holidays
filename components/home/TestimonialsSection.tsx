"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/homeData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TestimonialsSection() {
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
      <div className="mx-auto grid max-w-screen-2xl items-start gap-10 px-6 sm:px-12 lg:grid-cols-12 lg:px-20">
        <ScrollReveal className="lg:col-span-3">
          <SectionHeading
            title={"The memories speak\u00A0for themselves."}
            description="The best part of what we do? Hearing about the moments that made someone's journey special."
            centered={false}
          />
          <div className="mt-8 flex items-center gap-3">
            <Button
              type="button"
              onClick={scrollPrev}
              variant="tertiary"
              size="icon"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </Button>
            <Button
              type="button"
              onClick={scrollNext}
              variant="secondary"
              size="icon"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={100} className="min-w-0 lg:col-span-9">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="-ml-4 flex pb-2 pr-2">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <article className="flex h-full min-h-[360px] flex-col justify-between rounded-lg bg-white p-7">
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <Quote size={28} className="text-brand-blue/25" />
                        <div className="flex gap-1 text-[#EA580C]">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star key={index} size={14} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                      <p className="text-base font-semibold leading-relaxed text-brand-deep">
                        “{item.quote}”
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between border-t border-brand-blue/10 pt-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-sm font-bold text-[#1E293B]">
                          {item.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-brand-deep">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#4A5C6D]">
                            {item.place}
                          </p>
                        </div>
                      </div>
                      <span className="flex items-center gap-1 font-sans text-xs font-bold text-brand-deep">
                        <Star
                          size={13}
                          fill="currentColor"
                          className="text-[#EA580C]"
                        />
                        {item.rating}
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
