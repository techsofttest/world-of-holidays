import { Compass, Globe2, Heart, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Thoughtful planning",
    text: "Every itinerary is carefully designed around your travel style.",
  },
  {
    icon: ShieldCheck,
    title: "Travel with confidence",
    text: "Clear information and reliable support throughout your journey.",
  },
  {
    icon: Heart,
    title: "Personal attention",
    text: "Real people who listen, understand and help plan your trip.",
  },
  {
    icon: Globe2,
    title: "More to discover",
    text: "A world of destinations, experiences and possibilities.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-white pb-24 pt-12 text-brand-deep sm:pb-28 sm:pt-14">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <div className="mb-12 text-center">
          <h2 className="serif text-xl font-semibold text-brand-deep sm:text-2xl lg:text-3xl">
            Good people. Great journeys.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-7 text-[#4A5C6D]">
            Every journey deserves the right people behind it. Here&apos;s what
            makes planning with us different.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex justify-center text-brand-deep">
                  <Icon size={44} strokeWidth={1.75} />
                </div>
                <h3 className="serif mt-5 text-2xl font-bold text-brand-deep">
                  {feature.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-base leading-6 text-[#4A5C6D]">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
