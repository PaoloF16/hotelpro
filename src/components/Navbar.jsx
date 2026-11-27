import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/content";

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTealTheme = activePage === "servizi";

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/10 backdrop-blur-md transition-colors duration-500 ${
        isTealTheme ? "bg-tealdeep-950/90" : "bg-navy-950/90"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <button
          onClick={() => handleSelect("home")}
          className="font-display text-2xl tracking-[0.12em] text-white transition-opacity hover:opacity-85"
        >
          HOTEL PRO ITALIA
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden w-[138px] lg:block" />

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
          aria-label="Apri menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={`border-t border-white/10 px-5 py-4 lg:hidden ${
            isTealTheme ? "bg-tealdeep-950" : "bg-navy-950"
          }`}
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-brand-indigo text-white"
                      : "bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
