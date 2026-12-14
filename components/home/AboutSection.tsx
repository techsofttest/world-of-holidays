import { ArrowUpRight, Globe2, Heart } from "lucide-react";
import { images } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#051422] py-20 text-white lg:py-0"
    >
      <div className="mx-auto grid max-w-screen-2xl items-center gap-14 px-6 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:pl-0 lg:pr-20">
        <div className="relative lg:col-span-6 lg:h-full">
          <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[440px] lg:h-full lg:min-h-[480px] lg:rounded-none">
            <ImageCard
              src={images.about}
              alt="Travellers exploring a beautiful mountain lake"
            />
          </div>
          <div className="absolute bottom-6 right-4 max-w-[245px] rounded-2xl bg-brand-yellow p-6 text-brand-deep sm:bottom-8 sm:right-8 sm:max-w-[280px]">
            <span className="serif text-3xl font-bold sm:text-4xl">More than</span>
            <p className="mt-1 text-2xl font-bold">just a holiday.</p>
            <p className="mt-3 text-sm leading-6">
              It&apos;s the people you meet, the stories you collect and the
              feeling you bring home.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:py-16">
          <SectionHeading
            eyebrow="A LITTLE ABOUT US"
            title="We believe the best things happen out there."
            description="At World of Holidays, we believe travel is about more than ticking places off a list. It's about discovering new perspectives, connecting with cultures and creating stories that stay with you."
            light
          />

          <p className="mt-5 max-w-xl text-base leading-8 text-white/90">
            We bring together thoughtfully curated holiday experiences, reliable
            travel planning and a team that cares about making every journey
            meaningful.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
            <div>
              <Globe2 size={26} className="mb-4 text-white" />
              <h3 className="text-lg font-bold">Discover more</h3>
              <p className="mt-2 text-sm leading-6 text-white/85">
                Explore destinations across the globe.
              </p>
            </div>
            <div>
              <Heart size={26} className="mb-4 text-white" />
              <h3 className="text-lg font-bold">Travel better</h3>
              <p className="mt-2 text-sm leading-6 text-white/85">
                Experiences planned around you.
              </p>
            </div>
          </div>

          <Button
            href="#contact"
            variant="primary"
            surface="dark"
            size="lg"
            className="mt-9"
          >
            Get to know us <ArrowUpRight size={19} />
          </Button>
        </div>
      </div>
    </section>
  );
}
