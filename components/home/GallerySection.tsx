import { images } from "@/data/homeData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const row1 = [
  { src: "/gallery/g1.jpg", alt: "Couple walking on a wooden pier in the Maldives" },
  { src: "/gallery/g2.jpg", alt: "Traveller overlooking Bali rice terraces" },
  { src: "/gallery/g3.jpg", alt: "Family on a Kerala backwaters houseboat" },
  { src: "/gallery/g4.jpg", alt: "Friends on a scenic Swiss Alps train" },
  { src: "/gallery/g5.jpg", alt: "Travellers watching sunset in Dubai desert" },
];

const row2 = [
  { src: "/gallery/g6.jpg", alt: "Traveller exploring a Thai lantern market" },
  { src: "/gallery/g4.jpg", alt: "Friends on a scenic Swiss Alps train" },
  { src: "/gallery/g1.jpg", alt: "Couple walking on a wooden pier in the Maldives" },
  { src: "/gallery/g5.jpg", alt: "Travellers watching sunset in Dubai desert" },
  { src: "/gallery/g2.jpg", alt: "Traveller overlooking Bali rice terraces" },
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="bg-neutral-100 py-14 text-brand-deep lg:py-20"
    >
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <ScrollReveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="POSTCARDS FROM THE WORLD"
            title="A glimpse of what's waiting."
            description="A collection of places, people and moments that make us fall in love with travelling."
            centered={false}
          />
          <Button
            href="#contact"
            variant="secondary"
            surface="light"
            size="md"
            className="shrink-0"
          >
            Start your own story
          </Button>
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <div className="space-y-6 overflow-hidden rounded-lg">
            {/* Row 1 - Left to Right */}
            <div className="animate-marquee-ltr flex w-max gap-4">
              {[...row1, ...row1].map((item, idx) => (
                <div key={idx} className="shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-44 w-auto min-w-[160px] max-w-[340px] object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Row 2 - Left to Right */}
            <div className="animate-marquee-ltr flex w-max gap-4">
              {[...row2, ...row2].map((item, idx) => (
                <div key={idx} className="shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-44 w-auto min-w-[160px] max-w-[340px] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
