import { Star } from "lucide-react";
import { TravelPackage } from "@/data/homeData";
import { ImageCard } from "@/components/ui/ImageCard";

interface PackageCardProps {
  item: TravelPackage;
  href?: string;
}

export function PackageCard({ item, href = "/packages" }: PackageCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <a
        href={href}
        className="image-zoom relative block h-56 w-full overflow-hidden rounded-xl"
      >
        <ImageCard src={item.image} alt={item.name} />
      </a>

      <div className="flex flex-1 flex-col justify-between pt-3.5">
        <div>
          <p className="text-xs font-semibold text-[#63687A]">
            {item.location} · {item.duration}
          </p>
          <h3 className="mt-1 line-clamp-2 text-[17px] font-bold leading-snug text-[#1E293B] underline-offset-4 group-hover:underline">
            <a href={href}>{item.name}</a>
          </h3>
          <p className="mt-1.5 text-sm text-[#475569]">
            Curated stays · Guided transfers
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 font-sans text-sm">
          <div className="flex items-center gap-1">
            <Star size={15} fill="currentColor" className="text-[#EA580C]" />
            <span className="font-bold text-[#1E293B]">4.9</span>
            <span className="text-[#63687A]">(120+)</span>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-xs text-[#63687A]">From</span>
            <span className="text-xs text-[#63687A] line-through">
              {item.oldPrice}
            </span>
            <span className="text-base font-bold text-[#1E293B]">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
