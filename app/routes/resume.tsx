import { Link } from "react-router";
import type { Route } from "./+types/resume";
import { playSelect } from "../lib/sound";

const resumePdf = "/Sam_Mathew_Resume.pdf";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Résumé | Sam Mathew" },
    { name: "description", content: "Sam Ethan Mathew’s software engineering résumé." },
  ];
}

export default function Resume() {
  return (
    <section className="min-h-screen bg-paper-2 py-12 md:py-16">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <Link
          to="/#explore"
          className="font-mono text-sm uppercase tracking-widest text-muted hover:text-ink"
        >
          &larr; Back home
        </Link>
        <header className="my-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-bold text-ink">Résumé</h1>
          <div className="flex flex-wrap items-center gap-5">
            <a href={resumePdf} className="text-sm text-ink underline">
              Open PDF
            </a>
            <a
              href={resumePdf}
              download
              onClick={() => playSelect()}
              className="btn-ink rounded-sm bg-ink px-5 py-2.5 font-mono text-sm uppercase tracking-widest text-paper"
            >
              Download PDF
            </a>
          </div>
        </header>
        <object
          aria-label="Sam Ethan Mathew’s software engineering résumé"
          data={resumePdf}
          type="application/pdf"
          className="block h-[85vh] w-full rounded-sm border border-line bg-paper"
        >
          <p className="p-6"><a className="underline" href={resumePdf}>Read the résumé as a PDF</a></p>
        </object>
      </div>
    </section>
  );
}
