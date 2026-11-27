import React from "react";

export default function Footer({ activePage }) {
  const isTealTheme = activePage === "servizi";

  return (
    <footer
      className={`border-t border-white/10 text-slate-300 transition-colors duration-500 ${
        isTealTheme ? "bg-tealdeep-950" : "bg-navy-950"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div>
            <p className="font-display text-2xl tracking-[0.12em] text-white">
              HOTEL PRO ITALIA
            </p>
            <div className="mt-3 space-y-1 text-xs text-slate-400">
              <p>111 Lab</p>
              <p>P. IVA 03756450961</p>
              <p>Via Belvedere n. 3, Perugia (PG)</p>
            </div>
          </div>

          <div className="sm:text-right">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              CONTATTI
            </p>
            <div className="mt-2.5 space-y-1 text-xs text-slate-300">
              <p>
                <a
                  href="mailto:info@hotelproitalia.it"
                  className="transition-colors hover:text-white"
                >
                  info@hotelproitalia.it
                </a>
              </p>
              <p>
                <a
                  href="tel:+393520607849"
                  className="transition-colors hover:text-white"
                >
                  +39 352 060 7849
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-[11px] text-slate-500">
          © 2026 Hotel Pro Italia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
