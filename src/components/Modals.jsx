import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Download, BookOpen, Clock } from "lucide-react";

export function ContactModal({ isOpen, initialSubject, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [structure, setStructure] = useState("");
  const [subject, setSubject] = useState(initialSubject || "");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSubject(initialSubject || "");
    setSent(false);
  }, [initialSubject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex animate-fadeIn items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg animate-fadeUp rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          aria-label="Chiudi"
        >
          <X className="h-5 w-5" />
        </button>

        {sent ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h3 className="mt-4 font-display text-3xl tracking-wider text-navy-900">
              Richiesta inviata
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Grazie {name || "albergatore"}. Ti ricontatteremo al più presto su{" "}
              <span className="font-semibold text-navy-900">{email}</span>.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-lg bg-brand-indigo px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-indigoHover"
            >
              Torna alla piattaforma
            </button>
          </div>
        ) : (
          <>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-indigo">
              Parla con Noi
            </p>
            <h3 className="mt-1 font-display text-3xl tracking-wider text-navy-900">
              Raccontaci la tua struttura
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Rispondiamo personalmente a ogni richiesta per capire come aiutarti.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Nome e Cognome *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Es. Marco Rossi"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-indigo focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@struttura.it"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-indigo focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Struttura / Località
                </label>
                <input
                  type="text"
                  value={structure}
                  onChange={(e) => setStructure(e.target.value)}
                  placeholder="Es. Agriturismo San Felicissimo, Perugia"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-indigo focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Argomento
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Es. AGENT.HOST, Consulenza, Mentoring..."
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-indigo focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Messaggio *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descrivi brevemente le esigenze della tua struttura..."
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-indigo focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-brand-indigo px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-indigo/25 transition-all hover:-translate-y-0.5 hover:bg-brand-indigoHover"
              >
                Invia richiesta
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function GuideModal({ guide, onClose }) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    setDownloaded(false);
  }, [guide]);

  if (!guide) return null;

  return (
    <div className="fixed inset-0 z-50 flex animate-fadeIn items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl animate-fadeUp rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Chiudi"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 font-mono text-[11px] font-medium text-brand-indigo">
          {guide.pages} · {guide.date}
        </span>
        <h3 className="mt-3 font-display text-3xl tracking-wide text-navy-900">
          {guide.title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">{guide.excerpt}</p>

        <div className="mt-6 rounded-lg border border-slate-200 bg-cream p-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
            Indice della guida
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {guide.toc.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigo" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {downloaded ? (
            <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
              Download PDF avviato (demo).
            </div>
          ) : (
            <button
              onClick={() => setDownloaded(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-indigo px-5 py-2.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-indigoHover"
            >
              <Download className="h-4 w-4" />
              Scarica la guida PDF
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}

export function ArticleDrawer({ article, onClose, onOpenContact }) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex animate-fadeIn justify-end bg-navy-950/70 backdrop-blur-sm">
      <div className="relative h-full w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-10">
        <button
          onClick={onClose}
          className="sticky top-0 float-right rounded-lg bg-slate-100 p-2 text-slate-700 transition-colors hover:bg-navy-900 hover:text-white"
          aria-label="Chiudi articolo"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
          <span>{article.date}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <h2 className="mt-3 font-display text-4xl tracking-wide text-navy-900 sm:text-5xl">
          {article.title}
        </h2>
        <p className="mt-3 border-l-2 border-brand-indigo pl-4 text-base text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-slate-200 bg-cream p-6">
          <p className="font-display text-2xl tracking-wide text-navy-900">
            Vuoi parlarne insieme?
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Scrivici per confrontarti sulla gestione della tua struttura.
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenContact(`Articolo Blog: ${article.title}`);
            }}
            className="mt-4 rounded-lg bg-brand-indigo px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-indigoHover"
          >
            Parla con Noi
          </button>
        </div>
      </div>
    </div>
  );
}
