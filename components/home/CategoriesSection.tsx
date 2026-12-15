import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories, images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CategoriesSection() {
  return (
    <section
      id="categories"
      className="bg-slate-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <ScrollReveal className="mb-8">
          <SectionHeading
            title="Where will your story take you?"
            centered={false}
          />
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <a
              href="#packages"
              key={category.title}
              className="group flex flex-col"
            >
              <div className="image-zoom relative h-44 w-full overflow-hidden rounded-lg">
                <ImageCard src={category.image} alt={category.title} />
              </div>
              <h3 className="mt-2.5 text-base font-bold text-[#1E293B] underline-offset-4 group-hover:underline">
                {category.title}
              </h3>
            </a>
          ))}

          <a
            href="#packages"
            className="group flex flex-col text-[#1E293B]"
          >
            <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-200/70">
              {[
                { src: images.bali, style: "-translate-x-12 translate-y-2 -rotate-12" },
                { src: images.switzerland, style: "-translate-x-4 -rotate-3" },
                { src: images.thailand, style: "translate-x-4 translate-y-1 rotate-6" },
                { src: images.maldives, style: "translate-x-12 translate-y-2 rotate-12" },
              ].map((card, index) => (
                <div
                  key={index}
                  className={`absolute h-24 w-24 border-1 border-white overflow-hidden rounded-lg shadow-md transition duration-300 group-hover:scale-105 ${card.style}`}
                >
                  <Image
                    src={card.src}
                    alt="Destination"
                    fill
                    unoptimized
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <h3 className="mt-2.5 text-base font-bold text-[#1E293B] underline-offset-4 group-hover:underline">
              More destinations
            </h3>
          </a>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
