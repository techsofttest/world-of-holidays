"use client";

import { useState } from "react";
import Image from "next/image";
import { domesticPackages, internationalPackages } from "@/data/homeData";
import { Button } from "@/components/ui/Button";

interface PackagesDropdownProps {
  onClose: () => void;
}

export function PackagesDropdown({ onClose }: PackagesDropdownProps) {
  const [activePackageTab, setActivePackageTab] = useState<
    "international" | "domestic"
  >("international");

  const activePackages =
    activePackageTab === "international"
      ? internationalPackages
      : domesticPackages;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-full mt-2 hidden lg:block">
      <div className="mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-20">
        <div className="pointer-events-auto grid grid-cols-12 gap-8 rounded-xl border border-slate-200 bg-white p-8 shadow-xl">
          {/* Left Category Sidebar */}
          <div className="col-span-3 flex flex-col justify-between border-r border-slate-200 pr-6">
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setActivePackageTab("international")}
                className={`flex w-full items-center gap-2.5 text-left text-base font-bold transition ${
                  activePackageTab === "international"
                    ? "text-[#1E293B]"
                    : "text-[#475569] hover:text-[#1E293B]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    activePackageTab === "international"
                      ? "bg-[#0284C7]"
                      : "bg-transparent"
                  }`}
                />
                International Packages
              </button>

              <button
                type="button"
                onClick={() => setActivePackageTab("domestic")}
                className={`flex w-full items-center gap-2.5 text-left text-base font-bold transition ${
                  activePackageTab === "domestic"
                    ? "text-[#1E293B]"
                    : "text-[#475569] hover:text-[#1E293B]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    activePackageTab === "domestic"
                      ? "bg-[#0284C7]"
                      : "bg-transparent"
                  }`}
                />
                Domestic Packages
              </button>
            </div>

            <div className="pt-6">
              <Button
                href={
                  activePackageTab === "international"
                    ? "#international-packages"
                    : "#domestic-packages"
                }
                onClick={onClose}
                variant="secondary"
                size="sm"
              >
                View all
              </Button>
            </div>
          </div>

          {/* Right Packages Grid */}
          <div className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-5">
            {activePackages.map((pkg) => (
              <a
                key={pkg.name}
                href={
                  activePackageTab === "international"
                    ? "#international-packages"
                    : "#domestic-packages"
                }
                onClick={onClose}
                className="group flex items-center gap-3"
              >
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    unoptimized
                    sizes="44px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-bold leading-snug text-[#1E293B] underline-offset-2 group-hover:underline">
                    {pkg.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {pkg.location} ·{" "}
                    <span className="font-bold text-[#1E293B]">
                      {pkg.price}
                    </span>
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
