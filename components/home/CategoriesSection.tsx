import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories, images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CategoriesSection() {
  return (
    <section
      id="categories"
      className="relative z-20 mx-auto -mt-40 max-w-screen-2xl px-6 pb-14 pt-0 sm:-mt-48 sm:px-12 lg:-mt-60 lg:px-20 lg:pb-16"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="A WORLD OF POSSIBILITIES"
          title="Where will your story take you?"
          // description="From faraway adventures to familiar escapes, there's a journey for every kind of traveller."
          light
        />
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((category) => (
          <a
            href="#packages"
            key={category.title}
            className="group relative min-h-[210px] overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-1"
          >
            <ImageCard src={category.image} alt={category.title} />
            <div className="destination-overlay absolute inset-0" />

            <div className="absolute bottom-0 left-0 w-full p-4 text-white">
              <h3 className="serif text-base font-semibold leading-tight sm:text-lg">
                {category.title}
              </h3>
            </div>
          </a>
        ))}

        <a
          href="#packages"
          className="group flex min-h-[210px] flex-col justify-between rounded-2xl bg-white p-4 text-brand-deep transition duration-200 hover:-translate-y-1 hover:bg-brand-paper"
        >
          <div className="relative flex h-28 items-center justify-center pt-2">
            {[
              { src: images.bali, style: "-translate-x-10 translate-y-2 -rotate-12" },
              { src: images.switzerland, style: "-translate-x-3 -rotate-3" },
              { src: images.thailand, style: "translate-x-4 translate-y-1 rotate-6" },
              { src: images.maldives, style: "translate-x-10 translate-y-3 rotate-12" },
            ].map((card, index) => (
              <div
                key={index}
                className={`absolute h-20 w-20 overflow-hidden rounded-xl shadow-md transition duration-300 group-hover:scale-105 ${card.style}`}
              >
                <Image
                  src={card.src}
                  alt="Destination"
                  fill
                  unoptimized
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div>
            <h3 className="serif text-base font-semibold leading-tight sm:text-lg">
              More destinations
            </h3>
            <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-brand-blue">
              View all <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
