"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Phone, Plus, X } from "lucide-react";
import { categories } from "@/data/homeData";
import { Button } from "@/components/ui/Button";
import { PackagesDropdown } from "@/components/global/PackagesDropdown";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [packagesOpen, setPackagesOpen] = useState(false);
  const [menuExpanded, setMenuExpanded] = useState(false);

  const closeMenu = () => {
    setMobileOpen(false);
    setMenuExpanded(false);
  };

  return (
    <header
      onMouseLeave={() => setPackagesOpen(false)}
      className="sticky top-0 z-50 w-full bg-white/95 shadow-[0_4px_24px_rgba(9,43,75,0.06)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-2 sm:px-12 lg:px-20">
        <a href="#" className="relative z-50 flex shrink-0 items-center">
          <Image
            src="/logo/logo.png"
            alt="World of Holidays"
            width={240}
            height={88}
            priority
            className="h-14 w-auto object-contain sm:h-16 lg:h-20"
          />
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex">
          <a
            href="#"
            className="whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:text-brand-blue xl:px-2.5"
          >
            Home
          </a>
          <a
            href="#about"
            className="whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:text-brand-blue xl:px-2.5"
          >
            About
          </a>

          <div onMouseEnter={() => setPackagesOpen(true)}>
            <button
              onClick={() => setPackagesOpen(!packagesOpen)}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:text-brand-blue xl:px-2.5"
              aria-expanded={packagesOpen}
            >
              Packages
              <Plus
                size={15}
                className={`transition ${packagesOpen ? "rotate-45" : ""}`}
              />
            </button>
          </div>

          <a
            href="#gallery"
            className="whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:text-brand-blue xl:px-2.5"
          >
            Photo Gallery
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:text-brand-blue xl:px-2.5"
          >
            Contact Us
          </a>
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
          <Button
            href="tel:+918129122957"
            variant="secondary"
            surface="light"
            size="md"
            className="whitespace-nowrap"
          >
            <Phone size={15} />
            Talk to an expert
          </Button>
          <Button
            href="#contact"
            variant="primary"
            surface="light"
            size="md"
            className="whitespace-nowrap"
          >
            Plan my trip
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-50 rounded-md bg-brand-paper p-2.5 text-brand-deep lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* FULL-WIDTH PACKAGES DROPDOWN */}
      {packagesOpen && (
        <PackagesDropdown onClose={() => setPackagesOpen(false)} />
      )}

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-0 min-h-screen bg-brand-deep px-7 pb-12 pt-28 lg:hidden">
          <nav className="flex flex-col gap-7">
            <a
              onClick={closeMenu}
              href="#"
              className="serif text-3xl text-white"
            >
              Home
            </a>
            <a
              onClick={closeMenu}
              href="#about"
              className="serif text-3xl text-white"
            >
              About
            </a>
            <div>
              <button
                onClick={() => setMenuExpanded(!menuExpanded)}
                className="flex w-full items-center justify-between serif text-3xl text-white"
              >
                Packages
                <Plus
                  size={22}
                  className={`transition ${menuExpanded ? "rotate-45" : ""}`}
                />
              </button>
              {menuExpanded && (
                <div className="mt-5 flex flex-col gap-4 pl-4">
                  {categories.map((category) => (
                    <a
                      key={category.title}
                      onClick={closeMenu}
                      href="#categories"
                      className="text-base text-white/80"
                    >
                      {category.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              onClick={closeMenu}
              href="#gallery"
              className="serif text-3xl text-white"
            >
              Photo Gallery
            </a>
            <a
              onClick={closeMenu}
              href="#contact"
              className="serif text-3xl text-white"
            >
              Contact
            </a>
            <Button
              onClick={closeMenu}
              href="#contact"
              variant="primary"
              surface="dark"
              size="lg"
              className="mt-5 w-fit"
            >
              Plan my trip
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
