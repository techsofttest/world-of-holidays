"use client";

import { useState } from "react";
import { ArrowRight, CalendarDays, MapPin, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function SearchBarSection() {
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2 Travellers");
  const [budget, setBudget] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams({
      destination: destination || "Custom holiday",
      date: travelDate || "Flexible dates",
      travellers,
      budget: budget || "Any budget",
    });
    window.location.hash = `contact?${params.toString()}`;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto mt-6 w-full max-w-3xl text-left">
      <form
        onSubmit={handleSearch}
        className="grid gap-3 rounded-2xl bg-white p-3.5 shadow-[0_20px_60px_rgba(9,43,75,0.12)] sm:grid-cols-2 md:p-4 lg:grid-cols-[1.1fr_1fr_1fr_1fr_auto] lg:items-end"
      >
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <MapPin size={14} className="text-brand-deep" />
            Destination
          </label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full border-b border-brand-blue/20 bg-transparent py-1.5 text-sm font-medium text-brand-ink outline-none focus:border-brand-orange"
          >
            <option value="">Choose destination</option>
            <option>Dubai</option>
            <option>South India</option>
            <option>Bali</option>
            <option>Switzerland</option>
            <option>Thailand</option>
            <option>Europe</option>
          </select>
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
            className="w-full border-b border-brand-blue/20 bg-transparent py-1.5 text-sm font-medium text-brand-ink outline-none focus:border-brand-orange"
          />
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <Users size={14} className="text-brand-deep" />
            Travellers
          </label>
          <select
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            className="w-full border-b border-brand-blue/20 bg-transparent py-1.5 text-sm font-medium text-brand-ink outline-none focus:border-brand-orange"
          >
            <option>1 Traveller</option>
            <option>2 Travellers</option>
            <option>3 Travellers</option>
            <option>4 Travellers</option>
            <option>5+ Travellers</option>
            <option>Family</option>
            <option>Group</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <Wallet size={14} className="text-brand-deep" />
            Budget range
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full border-b border-brand-blue/20 bg-transparent py-1.5 text-sm font-medium text-brand-ink outline-none focus:border-brand-orange"
          >
            <option value="">Any budget</option>
            <option>Under ₹30,000</option>
            <option>₹30,000 – ₹60,000</option>
            <option>₹60,000 – ₹1,00,000</option>
            <option>₹1,00,000+</option>
          </select>
        </div>

        <Button type="submit" variant="primary" size="sm" className="h-10">
          Find my trip <ArrowRight size={15} />
        </Button>
      </form>
    </div>
  );
}
