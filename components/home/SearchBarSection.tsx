"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown, MapPin, Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";

const destinationsByCategory = {
  international: [
    "Dubai",
    "Bali",
    "Switzerland",
    "Thailand",
    "Maldives",
    "Singapore",
    "Vietnam",
    "Paris",
    "Europe",
  ],
  domestic: [
    "South India",
    "Kerala",
    "Kashmir",
    "Rajasthan",
    "Goa",
    "Himachal Pradesh",
    "Andaman Islands",
    "Varanasi & Ayodhya",
  ],
};

const budgetOptions = [
  "Any budget",
  "Under ₹30,000",
  "₹30,000 – ₹60,000",
  "₹60,000 – ₹1,00,000",
  "₹1,00,000+",
];

export function SearchBarSection() {
  const [category, setCategory] = useState<"international" | "domestic">(
    "international"
  );
  const [destination, setDestination] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [travelDate, setTravelDate] = useState("");
  const [budget, setBudget] = useState("Any budget");
  const [showBudgetDropdown, setShowBudgetDropdown] = useState(false);

  const filteredDestinations = destinationsByCategory[category].filter((item) =>
    item.toLowerCase().includes(destination.toLowerCase())
  );

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams({
      category,
      destination: destination || "Custom holiday",
      date: travelDate || "Flexible dates",
      budget: budget || "Any budget",
    });
    window.location.hash = `contact?${params.toString()}`;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mt-6 w-full max-w-3xl text-left">
      <div className="mb-2.5 inline-flex rounded-lg bg-white/15 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => {
            setCategory("international");
            setDestination("");
          }}
          className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${
            category === "international"
              ? "bg-white text-[#1E293B] shadow-sm"
              : "text-white hover:text-white/80"
          }`}
        >
          International
        </button>
        <button
          type="button"
          onClick={() => {
            setCategory("domestic");
            setDestination("");
          }}
          className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${
            category === "domestic"
              ? "bg-white text-[#1E293B] shadow-sm"
              : "text-white hover:text-white/80"
          }`}
        >
          Domestic
        </button>
      </div>

      <form
        onSubmit={handleSearch}
        className="grid gap-3 rounded-lg bg-white p-3.5 shadow-[0_20px_60px_rgba(9,43,75,0.12)] sm:grid-cols-2 md:p-4 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end"
      >
        <div className="relative">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <MapPin size={14} className="text-brand-deep" />
            Destination
          </label>
          <input
            type="text"
            value={destination}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            onChange={(e) => {
              setDestination(e.target.value);
              setShowSuggestions(true);
            }}
            placeholder={`Search ${category} destination...`}
            className="w-full border-b border-brand-blue/20 bg-transparent py-1.5 text-sm font-medium text-brand-ink outline-none placeholder:text-[#475569]/70 focus:border-brand-blue"
          />

          {showSuggestions && filteredDestinations.length > 0 && (
            <ul className="absolute left-0 top-full z-30 mt-2 max-h-48 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
              {filteredDestinations.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      setDestination(item);
                      setShowSuggestions(false);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-[#1E293B] hover:bg-neutral-100"
                  >
                    <MapPin size={13} className="text-[#0284C7]" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <CalendarDays size={14} className="text-brand-deep" />
            Travel date
          </label>
          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full border-b border-brand-blue/20 bg-transparent py-1.5 text-sm font-medium text-brand-ink outline-none focus:border-brand-blue"
          />
        </div>

        <div className="relative">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <Wallet size={14} className="text-brand-deep" />
            Budget range
          </label>
          <button
            type="button"
            onClick={() => setShowBudgetDropdown((prev) => !prev)}
            onBlur={() => setTimeout(() => setShowBudgetDropdown(false), 150)}
            className="flex w-full items-center justify-between border-b border-brand-blue/20 bg-transparent py-1.5 text-left text-sm font-medium text-brand-ink outline-none focus:border-brand-blue"
          >
            <span>{budget}</span>
            <ChevronDown
              size={14}
              className={`text-[#475569] transition ${
                showBudgetDropdown ? "rotate-180" : ""
              }`}
            />
          </button>

          {showBudgetDropdown && (
            <ul className="absolute left-0 top-full z-30 mt-2 w-full rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
              {budgetOptions.map((option) => (
                <li key={option}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      setBudget(option);
                      setShowBudgetDropdown(false);
                    }}
                    className={`flex w-full items-center px-3 py-2 text-left text-sm hover:bg-neutral-100 ${
                      budget === option
                        ? "font-bold text-[#0284C7]"
                        : "text-[#1E293B]"
                    }`}
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Button type="submit" variant="primary" size="sm" className="h-10">
          Find my trip
        </Button>
      </form>
    </div>
  );
}
