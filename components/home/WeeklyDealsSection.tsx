"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const weeklyDeals = [
  {
    title: "Maldives Calling",
    description:
      "Turquoise waters, slow mornings and an island escape worth dreaming about.",
    price: "₹69,900",
    oldPrice: "₹87,400",
    discount: "20%",
    image: images.maldives,
    alt: "Tropical island holiday",
  },
  {
    title: "Bali Island Escape",
    description:
      "Lush rice terraces, sunset temples and warm coastal evenings.",
    price: "₹49,900",
    oldPrice: "₹59,900",
    discount: "17%",
    image: images.bali,
    alt: "Bali island holiday",
  },
  {
    title: "Swiss Alpine Retreat",
    description:
      "Snow-dusted peaks, scenic rail journeys and serene mountain lakes.",
    price: "₹1,29,900",
    oldPrice: "₹1,52,900",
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
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-xl">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex">
                {weeklyDeals.map((deal) => (
                  <div
                    key={deal.title}
                    className="relative min-h-[360px] min-w-0 flex-[0_0_100%] bg-[#1E293B] text-white sm:min-h-[400px] lg:min-h-[420px]"
                  >
                    <div className="absolute left-6 top-6 z-10 flex h-20 w-20 rotate-[-12deg] flex-col items-center justify-center rounded-full border-2 border-dashed border-white/80 bg-[#0284C7] p-1 text-center text-white shadow-md sm:left-8 sm:top-8 sm:h-24 sm:w-24">
                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        SAVE UP TO
                      </span>
                      <span className="font-sans text-xl font-extrabold sm:text-2xl">
                        {deal.discount}
                      </span>
                    </div>

                    <div className="absolute right-6 top-6 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/90 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm sm:right-8 sm:top-8">
                      <Flame
                        size={14}
                        className="text-[#F43F5E]"
                        fill="currentColor"
                      />
                      Limited-Time Offer
                    </div>

                    <ImageCard src={deal.image} alt={deal.alt} />
                    <div className="destination-overlay absolute inset-0" />
                    <div className="absolute bottom-12 left-0 flex w-full flex-col justify-between gap-6 p-7 sm:flex-row sm:items-end sm:p-10">
                      <div>
                        <h3 className="serif text-2xl font-semibold sm:text-3xl lg:text-4xl">
                          {deal.title}
                        </h3>
                        <p className="mt-2 max-w-md text-sm text-white/90 sm:text-base">
                          {deal.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-3 sm:items-end">
                        <div className="sm:text-right">
                          <span className="text-xs text-white/80">
                            Starting from
                          </span>
                          <div className="flex items-baseline gap-2.5 sm:justify-end">
                            <p className="font-sans text-2xl font-bold sm:text-3xl">
                              {deal.price}
                            </p>
                            <span className="font-sans text-sm text-white/75 line-through sm:text-base">
                              {deal.oldPrice}
                            </span>
                          </div>
                        </div>
                        <Button
                          href="#contact"
                          variant="primary"
                          surface="dark"
                          size="md"
                        >
                          Grab this deal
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
        </ScrollReveal>
      </div>
    </section>
  );
}
