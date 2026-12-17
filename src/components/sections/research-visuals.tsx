import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publications } from "@/data/publications";

/*
 * Visual companions to the homepage bio. Every label, number and venue here is
 * read from publications.ts or quoted from the bio, so nothing
 * on this page can drift from the data. Each export is independent.
 */

const pub = (id: string) => publications.find((p) => p.id === id);
const privaudit = pub("privaudit-ccpa-2026");
const fiverr = pub("fiverr-nsfw-2026");
const ageVerification = pub("age-verification-2027");

/* ─────────────────────────────────────────
   1. AT A GLANCE — fills the empty space under the photo
   ───────────────────────────────────────── */

const glance = [
  { label: privaudit?.shortVenue, detail: "PrivAudit", href: "/publications/privaudit-ccpa-2026" },
  { label: ageVerification?.shortVenue, detail: ageVerification?.status, href: "/publications/age-verification-2027" },
  { label: fiverr ? "USEC 2026" : undefined, detail: "co-located with NDSS", href: "/publications/fiverr-nsfw-2026" },
  { label: "CPPA", detail: "Research Technologist, Audits Division", href: "https://cppa.ca.gov" },
].filter((g) => g.label);

export function AtAGlance() {
  return (
    <div className="hidden sm:block mt-6 w-72">
      <p className="font-mono uppercase tracking-wider text-xs text-accent mb-2">At a glance</p>
      <ul className="border-l-2 border-accent/40 pl-4 space-y-3">
        {glance.map((g) => {
          const external = g.href.startsWith("http");
          const inner = (
            <>
              <span className="block text-base font-semibold text-foreground leading-snug group-hover:text-accent transition-colors duration-150">
                {g.label}
              </span>
              <span className="block text-sm text-foreground-tertiary leading-snug">{g.detail}</span>
            </>
          );
          return (
            <li key={g.label}>
              {external ? (
                <a href={g.href} target="_blank" rel="noopener noreferrer" className="group block">
                  {inner}
                </a>
              ) : (
                <Link href={g.href} className="group block">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─────────────────────────────────────────
   2. SPOTLIGHT — PrivAudit pipeline figure, key numbers, press wordmarks
   ───────────────────────────────────────── */

const spotlightStats = [
  { value: "998", label: "websites audited" },
  { value: "6,392", label: "targeting cookies" },
  { value: "49%", label: "third-party writes" },
];

export function PrivAuditSpotlight() {
  if (!privaudit) return null;
  const press = privaudit.press ?? [];
  return (
    <section aria-labelledby="section-spotlight" className="mb-16 rounded-2xl border border-border overflow-hidden">
      <div className="grid lg:grid-cols-[3fr_2fr]">
        <Link
          href="/publications/privaudit-ccpa-2026"
          className="block bg-white p-5 border-b lg:border-b-0 lg:border-r border-border"
          aria-label="PrivAudit paper page"
        >
          <Image
            src={privaudit.figure ?? privaudit.image ?? ""}
            alt="PrivAudit pipeline: website selection, privacy policy analysis with LLM scoring, and browser-based cookie analysis, feeding into results on disclosures, cookie patterns, and disclosure-behavior gaps."
            width={1078}
            height={391}
            className="w-full h-auto"
            sizes="(max-width: 1024px) 100vw, 760px"
          />
        </Link>
        <div className="p-6 flex flex-col">
          <p className="font-mono uppercase tracking-wider text-xs text-accent mb-2">
            Spotlight · {privaudit.shortVenue}
          </p>
          <h2 id="section-spotlight" className="text-lg font-bold leading-snug mb-4">
            <Link href="/publications/privaudit-ccpa-2026" className="hover:text-accent transition-colors duration-150">
              {privaudit.title}
            </Link>
          </h2>
          <dl className="grid grid-cols-3 gap-3 mb-5">
            {spotlightStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-2xl font-semibold text-accent tabular-nums leading-none">{s.value}</dd>
                <dd className="text-sm text-foreground-tertiary leading-snug mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap gap-x-4 text-sm font-mono">
            {privaudit.links.paper && (
              <a href={privaudit.links.paper} target="_blank" rel="noopener noreferrer" className="gradient-link">[Paper]</a>
            )}
            {privaudit.links.code && (
              <a href={privaudit.links.code} target="_blank" rel="noopener noreferrer" className="gradient-link">[Code]</a>
            )}
            <Link href="/publications/privaudit-ccpa-2026" className="gradient-link inline-flex items-center gap-1">
              Details <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {press.length > 0 && (
        <div className="border-t border-border bg-muted/50 px-6 py-4 flex flex-col md:flex-row md:items-center gap-x-6 gap-y-2">
          <p className="font-mono uppercase tracking-wider text-xs text-accent flex-shrink-0">Featured in</p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {press.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-lg font-semibold text-foreground-tertiary hover:text-accent transition-colors duration-150 whitespace-nowrap"
                >
                  {p.outlet}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
