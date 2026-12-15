import { TravelPackage } from "@/data/homeData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PackageCard } from "@/components/ui/PackageCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface PackagesSectionProps {
  id?: string;
  title: string;
  description: string;
  items: TravelPackage[];
  bgClass?: string;
  viewAllHref?: string;
}

export function PackagesSection({
  id = "packages",
  title,
  description,
  items,
  bgClass = "bg-white",
  viewAllHref = "/packages",
}: PackagesSectionProps) {
  return (
    <section id={id} className={`${bgClass} py-14 lg:py-20`}>
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <ScrollReveal className="mb-10">
          <SectionHeading title={title} centered={false} />
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.slice(0, 8).map((item) => (
              <PackageCard key={item.name} item={item} href={viewAllHref} />
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10 flex justify-center">
          <Button
            href={viewAllHref}
            variant="secondary"
            surface="light"
            size="md"
          >
            View more
          </Button>
        </div>
      </div>
    </section>
  );
}
