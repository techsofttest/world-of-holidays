import { images } from "@/data/homeData";
import { SearchBarSection } from "@/components/home/SearchBarSection";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[640px] items-start bg-brand-deep sm:min-h-[700px] lg:min-h-[760px]">
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={images.hero}
          className="h-full w-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-gradient absolute inset-0" />
        <div className="hero-bottom-gradient absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#051422_0%,rgba(5,20,34,0.75)_20%,transparent_50%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-6 pb-24 pt-14 text-center sm:px-12 sm:pt-16 lg:px-20 lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="serif text-balance text-3xl font-semibold leading-[1.02] tracking-tight text-white sm:text-4xl lg:text-5xl">
            The world is <span className="italic text-white">waiting</span> for
            you.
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
