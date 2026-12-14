"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Phone, Plus, X } from "lucide-react";
import { categories } from "@/data/homeData";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [packagesOpen, setPackagesOpen] = useState(false);
  const [menuExpanded, setMenuExpanded] = useState(false);

  const closeMenu = () => {
    setMobileOpen(false);
    setMenuExpanded(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 shadow-[0_4px_24px_rgba(9,43,75,0.06)] backdrop-blur-md">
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

        <nav className="hidden items-center gap-2 lg:flex">
          <a
            href="#"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:bg-brand-paper hover:text-brand-blue"
          >
            Home
          </a>
          <a
            href="#about"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:bg-brand-paper hover:text-brand-blue"
          >
            About
          </a>

          <div className="relative">
            <button
              onClick={() => setPackagesOpen(!packagesOpen)}
              className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:bg-brand-paper hover:text-brand-blue"
              aria-expanded={packagesOpen}
            >
              Packages
              <Plus
                size={15}
                className={`transition ${packagesOpen ? "rotate-45" : ""}`}
              />
            </button>

            {packagesOpen && (
              <div className="absolute left-0 top-full mt-5 w-72 rounded-2xl bg-white p-3 text-brand-ink shadow-xl">
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-widest text-brand-muted">
                  Explore our tours
                </p>
                {categories.map((category) => (
                  <a
                    key={category.title}
                    href="#categories"
                    onClick={() => setPackagesOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition hover:bg-brand-paper"
                  >
                    {category.title}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#gallery"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:bg-brand-paper hover:text-brand-blue"
          >
            Photo Gallery
          </a>
          <a
            href="#contact"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold tracking-wide text-brand-deep transition hover:bg-brand-paper hover:text-brand-blue"
          >
            Contact Us
          </a>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href="tel:+910000000000"
            variant="secondary"
            surface="light"
            size="md"
          >
            <Phone size={15} />
            Talk to an expert
          </Button>
          <Button
            href="#contact"
            variant="primary"
            surface="light"
            size="md"
            className="group"
          >
            Plan my trip
            <ArrowUpRight
              size={17}
              className="transition group-hover:rotate-45"
            />
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-50 rounded-xl bg-brand-paper p-2.5 text-brand-deep lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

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
              Plan my trip <ArrowUpRight size={18} />
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
