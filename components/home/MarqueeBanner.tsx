import { Globe2, Sparkles } from "lucide-react";

export function MarqueeBanner() {
  return (
    <div className="overflow-hidden bg-brand-deep py-6 text-white">
      <div className="marquee-track flex w-max items-center gap-10">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="flex items-center gap-10">
            <span className="serif text-3xl italic">
              Collect moments, not things.
            </span>
            <Sparkles className="text-white/80" size={20} />
            <span className="text-sm font-bold tracking-[0.2em]">
              EXPLORE MORE
            </span>
            <span className="serif text-3xl italic">The journey is yours.</span>
            <Globe2 className="text-white/80" size={20} />
          </div>
        ))}
      </div>
    </div>
  );
}
