import React, { useState } from "react";
import {
  Home,
  Phone,
  Lightbulb,
  BookOpen,
  Users,
  Compass,
  Code2,
  Palette,
  TrendingUp,
  Search,
  Headphones,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Monitor,
  Smartphone,
  CheckCircle2,
  Clock,
  Sparkles,
  Check,
  X as XIcon,
  GraduationCap,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import { ContactModal, GuideModal, ArticleDrawer } from "./components/Modals";
import {
  HOME_STATS,
  PLATFORM_PILLARS,
  AGENT_OPERATIONS,
  AGENT_BENEFITS,
  AGENT_MODULES,
  SERVICES_LIST,
  HOW_WE_WORK_STEPS,
  PRACTICAL_STEPS,
  GUIDES_LIST,
  BLOG_POSTS,
  EXPLORE_STRUCTURES,
} from "./data/content";

function PillarIcon({ name }) {
  const cls = "h-4 w-4 text-slate-700";
  switch (name) {
    case "home":
      return <Home className={cls} />;
    case "phone":
      return <Phone className={cls} />;
    case "bulb":
      return <Lightbulb className={cls} />;
    case "book":
      return <BookOpen className={cls} />;
    case "users":
      return <Users className={cls} />;
    default:
      return <Compass className={cls} />;
  }
}

function ServiceIcon({ name }) {
  const cls = "h-4 w-4 text-tealdeep-900";
  switch (name) {
    case "code":
      return <Code2 className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "chart":
      return <TrendingUp className={cls} />;
    case "search":
      return <Search className={cls} />;
    default:
      return <Headphones className={cls} />;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("");
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const openContact = (subject = "") => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream text-slate-900">
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main key={activePage} className="flex-1 animate-fadeIn">
        {/* ==================== HOME ==================== */}
        {activePage === "home" && (
          <>
            <section className="relative overflow-hidden bg-navy-950 bg-grid-navy text-white">
              <div className="hero-radial-glow pointer-events-none absolute inset-0" />
              <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-20 text-center lg:px-8 lg:pb-24 lg:pt-24">
                <Reveal>
                  <h1 className="font-display text-6xl tracking-[0.08em] text-white sm:text-7xl lg:text-8xl">
                    HOTEL PRO ITALIA
                  </h1>
                  <p className="mt-2 text-lg font-medium text-slate-200 sm:text-2xl">
                    Tecnologia, Turismo,{" "}
                    <span className="text-brand-sky">Ospitalità.</span>
                  </p>
                  <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
                    Una piattaforma dedicata agli operatori hospitality italiani
                    che condividono l&apos;interesse per tecnologia, turismo ed
                    ospitalità, e la voglia di far vivere un&apos;esperienza
                    fantastica a chi sceglie di visitare il nostro Paese.
                  </p>

                  <div className="mt-8">
                    <button
                      onClick={() => openContact("Richiesta informazioni Home")}
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-indigo px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-indigo/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-indigoHover hover:shadow-brand-indigo/50"
                    >
                      Parla con Noi
                    </button>
                  </div>
                </Reveal>

                <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 border-t border-white/10 pt-10 sm:grid-cols-4">
                  {HOME_STATS.map((stat, idx) => (
                    <Reveal key={stat.label} delay={idx * 90}>
                      <p className="font-display text-4xl tracking-wider text-white sm:text-5xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {stat.label}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* LA PIATTAFORMA */}
            <section className="bg-cream py-20 lg:py-24">
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <Reveal className="mx-auto max-w-2xl text-center">
                  <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50/70 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-indigo">
                    LA PIATTAFORMA
                  </span>
                  <h2 className="mt-4 font-display text-4xl tracking-[0.06em] text-navy-900 sm:text-5xl">
                    Esperienza Reale{" "}
                    <span className="text-brand-indigo">Operatori Reali</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    L&apos;esperienza maturata in anni di lavoro nella gestione
                    di una struttura ricettiva permette di sviluppare sistemi
                    tecnologici capaci di rispondere realmente ad esigenze
                    operative concrete di chi fa questo lavoro ogni giorno.
                  </p>
                </Reveal>

                <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {PLATFORM_PILLARS.map((pillar, idx) => (
                    <Reveal key={pillar.id} delay={idx * 70}>
                      <button
                        onClick={() => navigateTo(pillar.id)}
                        className="group flex h-full w-full flex-col rounded-xl border border-slate-200/90 bg-white p-7 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-indigo/40 hover:shadow-xl hover:shadow-navy-950/5"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-colors group-hover:border-brand-indigo/30 group-hover:bg-indigo-50">
                          <PillarIcon name={pillar.icon} />
                        </div>
                        <h3 className="mt-5 font-display text-2xl tracking-[0.06em] text-navy-900 transition-colors group-hover:text-brand-indigo">
                          {pillar.title}
                        </h3>
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {pillar.description}
                        </p>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA BANNER */}
            <section className="relative overflow-hidden bg-navy-950 bg-grid-navy py-20 text-center text-white">
              <div className="hero-radial-glow pointer-events-none absolute inset-0 opacity-60" />
              <Reveal className="relative mx-auto max-w-2xl px-5">
                <h2 className="font-display text-4xl tracking-[0.06em] text-white sm:text-5xl">
                  Cambio vita e compro un{" "}
                  <span className="text-brand-sky">Agriturismo</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Dalla città all&apos;ospitalità, un&apos;illusione di
                  tranquillità mascherata da una rete di regolamentazioni,
                  procedure e operazioni ripetitive da affrontare ogni giorno.
                  Se anche tu vivi questo tutti i giorni e ti sei stufato premi
                  il bottone qui sotto e parliamone.
                </p>
                <button
                  onClick={() =>
                    openContact("Cambio vita e compro un Agriturismo")
                  }
                  className="mt-8 rounded-lg bg-brand-indigo px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-indigo/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-indigoHover"
                >
                  Parla con Noi
                </button>
              </Reveal>
            </section>
          </>
        )}

        {/* ==================== PRODOTTI (AGENT.HOST) ==================== */}
        {activePage === "prodotti" && (
          <>
            <section className="relative overflow-hidden bg-navy-950 bg-grid-navy py-20 text-center text-white lg:py-24">
              <div className="hero-radial-glow pointer-events-none absolute inset-0" />
              <Reveal className="relative mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] text-white sm:text-7xl">
                  AGENT.HOST
                </h1>
                <p className="mt-2 text-base font-medium text-slate-200 sm:text-xl">
                  Software operativi per{" "}
                  <span className="text-brand-sky">strutture ricettive.</span>
                </p>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
                  Progettati per facilitare ogni azione nella gestione: integrano
                  la tecnologia in modo semplice e pratico per farti risparmiare
                  tempo e ridurre lo stress quotidiano.
                </p>
              </Reveal>
            </section>

            {/* 4 SEMPLICI OPERAZIONI */}
            <section className="bg-cream py-16 lg:py-20">
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <Reveal className="text-center">
                  <h2 className="font-display text-3xl tracking-[0.08em] text-navy-900 sm:text-4xl">
                    4 SEMPLICI OPERAZIONI
                  </h2>
                  <div className="mx-auto mt-2.5 h-0.5 w-10 bg-navy-900" />
                </Reveal>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {AGENT_OPERATIONS.map((op, idx) => (
                    <Reveal key={op.step} delay={idx * 80}>
                      <div className="h-full rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {op.step}
                        </span>
                        <h3 className="mt-2 font-display text-2xl tracking-wider text-navy-900">
                          {op.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {op.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* SEMPLIFICA LA GESTIONE */}
            <section className="bg-navy-900 bg-grid-navy py-16 text-white lg:py-20">
              <div className="mx-auto max-w-5xl px-5 lg:px-8">
                <Reveal className="text-center">
                  <h2 className="font-display text-3xl tracking-[0.07em] text-white sm:text-4xl">
                    Semplifica la gestione —{" "}
                    <span className="text-brand-sky">Guadagna tempo.</span>
                  </h2>
                </Reveal>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                  {AGENT_BENEFITS.map((b, idx) => (
                    <Reveal key={idx} delay={idx * 90}>
                      <div className="flex h-full flex-col items-center rounded-xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:border-white/20 hover:bg-white/[0.08]">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-brand-sky">
                          {b.icon === "clock" && <Clock className="h-5 w-5" />}
                          {b.icon === "team" && <Users className="h-5 w-5" />}
                          {b.icon === "spark" && (
                            <Sparkles className="h-5 w-5" />
                          )}
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {b.text}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* 9 SOFTWARE OPERATIVI */}
            <section className="bg-cream py-20">
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <Reveal className="text-center">
                  <h2 className="font-display text-4xl tracking-[0.06em] text-navy-900 sm:text-5xl">
                    Software Operativi disponibili:
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Ogni modulo risolve un problema operativo reale della tua
                    struttura ricettiva.
                  </p>
                </Reveal>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {AGENT_MODULES.map((mod, idx) => (
                    <Reveal key={mod.id} delay={(idx % 3) * 80}>
                      <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                        <div
                          className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${mod.headerBg} px-6 text-center text-white`}
                        >
                          <span className="absolute right-3.5 top-3.5 h-2.5 w-2.5 rounded-full bg-white/80" />
                          <h3 className="font-display text-3xl tracking-[0.08em] text-white transition-transform duration-300 group-hover:scale-105">
                            {mod.name}
                          </h3>
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <p className="text-sm font-bold text-navy-900">
                              {mod.displayTitle}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {mod.short}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              openContact(
                                `Specifiche AGENT.HOST: ${mod.displayTitle}`
                              )
                            }
                            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy-900 transition-colors hover:text-brand-indigo"
                          >
                            Richiedi le specifiche
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* COME FUNZIONA */}
            <section className="bg-navy-900 bg-grid-navy py-16 text-white">
              <div className="mx-auto max-w-4xl px-5 text-center">
                <Reveal>
                  <h2 className="font-display text-3xl tracking-[0.08em] sm:text-4xl">
                    Come funziona:
                  </h2>
                  <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
                    <div className="flex flex-col items-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-amber-300">
                        <Monitor className="h-8 w-8" />
                      </div>
                      <p className="mt-3 text-xs font-medium text-slate-300">
                        Desktop Software
                      </p>
                    </div>
                    <ArrowRight className="hidden h-5 w-5 text-slate-400 sm:block" />
                    <div className="flex flex-col items-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-sky-300">
                        <Smartphone className="h-8 w-8" />
                      </div>
                      <p className="mt-3 text-xs font-medium text-slate-300">
                        Mobile App
                      </p>
                    </div>
                    <ArrowRight className="hidden h-5 w-5 text-slate-400 sm:block" />
                    <div className="flex flex-col items-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/20 text-emerald-400">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <p className="mt-3 text-xs font-medium text-slate-300">
                        Gestione Semplificata
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* SVILUPPO PERSONALIZZATO */}
            <section className="bg-cream py-16 text-center">
              <Reveal className="mx-auto max-w-2xl px-5">
                <h2 className="font-display text-3xl tracking-[0.06em] text-navy-900 sm:text-4xl">
                  Sviluppo personalizzato e integrazione:
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Tutti i moduli vengono configurati e adattati sulle reali
                  esigenze operative della tua struttura, integrandosi con i
                  tuoi strumenti abituali senza stravolgere il modo di lavorare.
                </p>
              </Reveal>
            </section>

            {/* CONFIGURAZIONE */}
            <section className="bg-navy-900 bg-grid-navy py-16 text-center text-white">
              <Reveal className="mx-auto max-w-xl px-5">
                <h2 className="font-display text-3xl tracking-[0.08em] sm:text-4xl">
                  Configurazione
                </h2>
                <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                  Scrivici per attivare una demo o configurare i moduli AGENT.HOST
                  per la tua struttura.
                </p>
                <button
                  onClick={() => openContact("Configurazione AGENT.HOST")}
                  className="mt-6 rounded-lg bg-brand-indigo px-6 py-2.5 text-xs font-semibold text-white shadow-lg shadow-brand-indigo/25 transition-all hover:-translate-y-0.5 hover:bg-brand-indigoHover"
                >
                  Parla con Noi
                </button>
              </Reveal>
            </section>
          </>
        )}

        {/* ==================== SERVIZI ==================== */}
        {activePage === "servizi" && (
          <>
            <section className="relative overflow-hidden bg-tealdeep-950 bg-grid-navy py-20 text-center text-white lg:py-24">
              <div className="teal-radial-glow pointer-events-none absolute inset-0" />
              <Reveal className="relative mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] text-white sm:text-7xl">
                  SERVIZI
                </h1>
                <p className="mt-2 text-base font-medium text-slate-200 sm:text-xl">
                  Da un Albergatore per gli{" "}
                  <span className="text-teal-300">Albergatori.</span>
                </p>
                <p className="mx-auto mt-5 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Negli ultimi 3 anni, aiutando mia madre a rilanciare e gestire
                  l&apos;Agriturismo San Felicissimo di Perugia e raggiungendo
                  ottimi numeri, ho sviluppato diverse competenze e strategie
                  che voglio e posso condividere con altri albergatori.
                </p>
              </Reveal>
            </section>

            {/* SERVIZI DISPONIBILI (3 + 2 centrados como en la captura) */}
            <section className="bg-cream py-20">
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <Reveal className="text-center">
                  <h2 className="font-display text-4xl tracking-[0.06em] text-tealdeep-950 sm:text-5xl">
                    Servizi disponibili
                  </h2>
                  <div className="mx-auto mt-2.5 h-0.5 w-10 bg-tealdeep-900" />
                </Reveal>

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                  {SERVICES_LIST.slice(0, 3).map((srv, idx) => (
                    <Reveal key={srv.title} delay={idx * 80}>
                      <div className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div>
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
                            <ServiceIcon name={srv.icon} />
                          </div>
                          <h3 className="mt-4 font-display text-2xl tracking-wide text-tealdeep-950">
                            {srv.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {srv.description}
                          </p>
                        </div>
                        <button
                          onClick={() => openContact(`Servizio: ${srv.title}`)}
                          className="mt-6 flex w-full items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-tealdeep-900 transition-colors group-hover:text-brand-indigo"
                        >
                          <span>Richiedi le specifiche</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 transition-colors group-hover:border-brand-indigo group-hover:bg-brand-indigo group-hover:text-white">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    </Reveal>
                  ))}
                </div>

                <div className="mx-auto mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
                  {SERVICES_LIST.slice(3).map((srv, idx) => (
                    <Reveal key={srv.title} delay={idx * 90}>
                      <div className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div>
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
                            <ServiceIcon name={srv.icon} />
                          </div>
                          <h3 className="mt-4 font-display text-2xl tracking-wide text-tealdeep-950">
                            {srv.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {srv.description}
                          </p>
                        </div>
                        <button
                          onClick={() => openContact(`Servizio: ${srv.title}`)}
                          className="mt-6 flex w-full items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-tealdeep-900 transition-colors group-hover:text-brand-indigo"
                        >
                          <span>Richiedi le specifiche</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 transition-colors group-hover:border-brand-indigo group-hover:bg-brand-indigo group-hover:text-white">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* COME OPERIAMO */}
            <section className="bg-tealdeep-900 bg-grid-navy py-20 text-white">
              <div className="mx-auto max-w-6xl px-5 lg:px-8">
                <Reveal className="text-center">
                  <h2 className="font-display text-4xl tracking-[0.06em] sm:text-5xl">
                    Come operiamo
                  </h2>
                  <p className="mx-auto mt-2 max-w-xl text-xs text-slate-300 sm:text-sm">
                    Mi piace entrare personalmente nell&apos;operatività della
                    struttura, sia da remoto sia in presenza quando necessario.
                  </p>
                </Reveal>

                <div className="relative mt-12 grid gap-5 md:grid-cols-5">
                  <div className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-px bg-white/20 md:block" />
                  {HOW_WE_WORK_STEPS.map((st, idx) => (
                    <Reveal
                      key={st.num}
                      delay={idx * 80}
                      className="flex flex-col items-center"
                    >
                      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-teal-300/60 bg-tealdeep-950 font-mono text-xs font-semibold text-teal-300">
                        {st.num}
                      </span>
                      <div className="mt-4 h-full w-full rounded-xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm transition-colors hover:bg-white/10">
                        <h3 className="font-display text-xl tracking-wide text-white">
                          {st.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {st.desc}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* COME FUNZIONA NEL PRATICO */}
            <section className="bg-cream py-20">
              <div className="mx-auto max-w-5xl px-5 lg:px-8">
                <Reveal className="text-center">
                  <h2 className="font-display text-4xl tracking-[0.06em] text-tealdeep-950 sm:text-5xl">
                    Come funziona nel pratico?
                  </h2>
                  <div className="mx-auto mt-2.5 h-0.5 w-10 bg-tealdeep-900" />
                </Reveal>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {PRACTICAL_STEPS.map((step, idx) => (
                    <Reveal key={step.num} delay={idx * 90}>
                      <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <span className="font-mono text-xs font-semibold text-teal-700">
                          {step.num}
                        </span>
                        <h3 className="mt-2 font-display text-2xl tracking-wide text-tealdeep-950">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {step.desc}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>

                <div className="mt-10 text-center">
                  <button
                    onClick={() => openContact("Chiamata introduttiva Servizi")}
                    className="rounded-lg bg-tealdeep-900 px-7 py-3 text-xs font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-tealdeep-800"
                  >
                    Parla con Noi
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================== GUIDE ==================== */}
        {activePage === "guide" && (
          <>
            <section className="relative overflow-hidden bg-navy-950 bg-grid-navy py-20 text-center text-white lg:py-24">
              <div className="hero-radial-glow pointer-events-none absolute inset-0" />
              <Reveal className="relative mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] text-white sm:text-7xl">
                  GUIDE
                </h1>
                <p className="mt-2 text-base font-medium text-slate-200 sm:text-xl">
                  Consigli per{" "}
                  <span className="text-brand-sky">Albergatori.</span>
                </p>
                <p className="mx-auto mt-4 max-w-xl text-xs text-slate-400 sm:text-sm">
                  Esperienze, consigli e approfondimenti dedicati alla gestione
                  delle strutture ricettive.
                </p>
              </Reveal>
            </section>

            <section className="bg-cream py-20">
              <div className="mx-auto grid max-w-4xl gap-8 px-5 md:grid-cols-2 lg:px-8">
                {GUIDES_LIST.map((guide, idx) => (
                  <Reveal key={guide.id} delay={idx * 100}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                      {/* Portada gráfica fiel a la captura */}
                      <div className="relative flex h-56 flex-col items-center justify-center border-b border-slate-100 bg-[#FAF9F3] p-6 text-center">
                        {guide.coverType === "errori" ? (
                          <div>
                            <p className="font-display text-5xl leading-none tracking-wide text-navy-900">
                              11 Errori
                            </p>
                            <p className="mt-1 text-sm font-bold text-slate-700">
                              False Convinzioni
                            </p>
                            <p className="mt-0.5 font-display text-3xl tracking-wider text-emerald-700">
                              DA <span className="text-rose-600">EVITARE</span>
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                              Lavorando come Albergatore
                            </p>
                          </div>
                        ) : (
                          <div>
                            <TrendingUp className="mx-auto h-7 w-7 text-navy-900" />
                            <p className="mt-1 text-sm font-bold text-slate-700">
                              Prima
                            </p>
                            <p className="font-display text-5xl leading-none tracking-wide text-emerald-700">
                              Guadagno
                            </p>
                            <p className="mt-2 text-[11px] font-medium text-slate-600">
                              Metodo di calcolo delle tariffe deterministico.
                            </p>
                          </div>
                        )}
                        <span className="absolute bottom-2.5 right-3 font-mono text-[9px] tracking-widest text-slate-400">
                          HOTEL PRO ITALIA
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="font-mono text-[11px] text-slate-400">
                            {guide.date}
                          </p>
                          <h2 className="mt-2 font-display text-2xl tracking-wide text-navy-900">
                            {guide.title}
                          </h2>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600">
                            {guide.excerpt}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedGuide(guide)}
                          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 transition-colors hover:text-brand-indigo"
                        >
                          Scarica la guida
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ==================== BLOG ==================== */}
        {activePage === "blog" && (
          <>
            <section className="relative overflow-hidden bg-navy-950 bg-grid-navy py-20 text-center text-white lg:py-24">
              <div className="hero-radial-glow pointer-events-none absolute inset-0" />
              <Reveal className="relative mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] text-white sm:text-7xl">
                  BLOG
                </h1>
                <p className="mt-2 text-base font-medium text-slate-200 sm:text-xl">
                  Storie, Notizie, Ricerche e{" "}
                  <span className="text-brand-sky">Opinioni.</span>
                </p>
                <p className="mx-auto mt-4 max-w-xl text-xs text-slate-400 sm:text-sm">
                  Un blog originale fatto come ai vecchi tempi per raccontare
                  storie, raccogliere opinioni, condividere informazioni e
                  passare il tempo leggendo qualcosa di utile e dilettevole.
                </p>
              </Reveal>
            </section>

            <section className="bg-cream py-20">
              <div className="mx-auto grid max-w-6xl gap-7 px-5 md:grid-cols-3 lg:px-8">
                {BLOG_POSTS.map((post, idx) => (
                  <Reveal key={post.id} delay={idx * 90}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                      {/* Portada gráfica fiel a la captura */}
                      <div className="relative flex h-48 flex-col items-center justify-center border-b border-slate-100 bg-[#FAF9F3] p-5 text-center">
                        {post.coverType === "pro-contro" && (
                          <div>
                            <p className="text-xs font-semibold text-slate-600">
                              Vita da
                            </p>
                            <p className="font-display text-3xl leading-none tracking-wide text-navy-900">
                              Albergatore
                            </p>
                            <p className="font-display text-3xl leading-none tracking-wide text-emerald-700">
                              pro <span className="text-slate-400">e</span>{" "}
                              <span className="text-slate-800">contro</span>
                            </p>
                            <div className="mt-3 flex justify-center gap-2.5">
                              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-white">
                                <Check className="h-4 w-4" />
                              </span>
                              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-rose-600 text-white">
                                <XIcon className="h-4 w-4" />
                              </span>
                            </div>
                          </div>
                        )}

                        {post.coverType === "cambio-vita" && (
                          <div>
                            <p className="text-sm font-bold text-slate-700">
                              Cambio vita
                            </p>
                            <p className="font-display text-3xl leading-tight tracking-wide text-navy-900">
                              e Divento Albergatore
                            </p>
                            <span className="mt-2 inline-block rounded-full bg-indigo-50 px-3 py-0.5 font-mono text-[10px] text-brand-indigo">
                              STORIE REALI
                            </span>
                          </div>
                        )}

                        {post.coverType === "intervista" && (
                          <div className="flex h-full w-full flex-col justify-between overflow-hidden">
                            <div className="grid h-20 grid-cols-2 gap-1 overflow-hidden rounded-md">
                              <div className="bg-gradient-to-br from-amber-700 via-amber-500 to-orange-300" />
                              <div className="bg-gradient-to-br from-sky-700 via-cyan-500 to-emerald-400" />
                            </div>
                            <div className="pt-2 text-left">
                              <p className="text-[10px] font-semibold text-slate-500">
                                Hotel Pro Italia intervista
                              </p>
                              <p className="font-display text-2xl tracking-wide text-emerald-700">
                                Ste San Felicissimo
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="font-mono text-[11px] text-slate-400">
                            {post.date}
                          </p>
                          <h2 className="mt-1.5 font-display text-2xl tracking-wide text-navy-900">
                            {post.title}
                          </h2>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600">
                            {post.excerpt}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedArticle(post)}
                          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 transition-colors hover:text-brand-indigo"
                        >
                          Leggi l&apos;articolo
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ==================== MENTORING ==================== */}
        {activePage === "mentoring" && (
          <>
            <section className="bg-navy-950 bg-grid-navy py-20 text-center text-white">
              <Reveal className="mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] sm:text-7xl">
                  MENTORING
                </h1>
                <p className="mt-2 text-lg text-slate-300">
                  Affiancamento one-to-one per{" "}
                  <span className="text-brand-sky">albergatori.</span>
                </p>
              </Reveal>
            </section>
            <section className="bg-cream py-20">
              <div className="mx-auto max-w-5xl px-5">
                <div className="grid gap-6 md:grid-cols-3">
                  {[
                    {
                      num: "01",
                      title: "Situazione Reale",
                      text: "Analizziamo conti, flussi di prenotazione, recensioni e carico operativo settimanale.",
                    },
                    {
                      num: "02",
                      title: "Calendario Condiviso",
                      text: "Appuntamenti settimanali con obiettivi concreti e verifiche costanti.",
                    },
                    {
                      num: "03",
                      title: "Autonomia",
                      text: "Costruiamo un metodo solido che puoi gestire in autonomia stagione dopo stagione.",
                    },
                  ].map((item, idx) => (
                    <Reveal key={item.num} delay={idx * 90}>
                      <div className="h-full rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
                        <span className="font-mono text-xs font-semibold text-brand-indigo">
                          {item.num}
                        </span>
                        <h2 className="mt-2 font-display text-2xl tracking-wide text-navy-900">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                          {item.text}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div className="mt-10 text-center">
                  <button
                    onClick={() => openContact("Richiesta Mentoring")}
                    className="rounded-lg bg-brand-indigo px-7 py-3 text-sm font-semibold text-white shadow-md hover:bg-brand-indigoHover"
                  >
                    Parla con Noi
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================== ACADEMY ==================== */}
        {activePage === "academy" && (
          <>
            <section className="bg-navy-950 bg-grid-navy py-20 text-center text-white">
              <Reveal className="mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] sm:text-7xl">
                  ACADEMY
                </h1>
                <p className="mt-2 text-lg text-slate-300">
                  Formazione pratica su{" "}
                  <span className="text-brand-sky">
                    gestione, tariffe e tecnologia.
                  </span>
                </p>
              </Reveal>
            </section>
            <section className="bg-cream py-20">
              <div className="mx-auto max-w-4xl space-y-4 px-5">
                {[
                  {
                    code: "MOD 01",
                    title: "Controllo di Gestione e Tariffe Deterministiche",
                    status: "Iscrizioni aperte",
                  },
                  {
                    code: "MOD 02",
                    title: "Digitalizzazione del Check-in e Comunicazione Ospiti",
                    status: "Iscrizioni aperte",
                  },
                  {
                    code: "MOD 03",
                    title: "Automazioni e Software Operativi per l'Hospitality",
                    status: "In arrivo",
                  },
                ].map((c, idx) => (
                  <Reveal key={c.code} delay={idx * 80}>
                    <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-brand-indigo">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-semibold text-brand-indigo">
                            {c.code}
                          </span>
                          <h2 className="font-display text-2xl tracking-wide text-navy-900">
                            {c.title}
                          </h2>
                        </div>
                      </div>
                      <button
                        onClick={() => openContact(`Info Academy: ${c.title}`)}
                        className="shrink-0 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-brand-indigo hover:bg-brand-indigo hover:text-white"
                      >
                        {c.status} →
                      </button>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ==================== ESPLORA ==================== */}
        {activePage === "esplora" && (
          <>
            <section className="bg-navy-950 bg-grid-navy py-20 text-center text-white">
              <Reveal className="mx-auto max-w-3xl px-5">
                <h1 className="font-display text-6xl tracking-[0.1em] sm:text-7xl">
                  ESPLORA
                </h1>
                <p className="mt-2 text-lg text-slate-300">
                  Strutture ricettive che applicano la{" "}
                  <span className="text-brand-sky">
                    tecnologia per ospitare meglio.
                  </span>
                </p>
              </Reveal>
            </section>
            <section className="bg-cream py-20">
              <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3 lg:px-8">
                {EXPLORE_STRUCTURES.map((st, idx) => (
                  <Reveal key={st.name} delay={idx * 90}>
                    <div className="h-full rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-brand-indigo">
                        {st.location}
                      </p>
                      <h2 className="mt-2 font-display text-3xl tracking-wide text-navy-900">
                        {st.name}
                      </h2>
                      <p className="text-xs font-medium text-slate-500">
                        {st.type}
                      </p>
                      <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {st.note}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {st.stack.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer activePage={activePage} />

      <ContactModal
        isOpen={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
      <GuideModal
        guide={selectedGuide}
        onClose={() => setSelectedGuide(null)}
      />
      <ArticleDrawer
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenContact={openContact}
      />
    </div>
  );
}
