"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ChevronDown, ChevronUp, ArrowUpRight, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { FadeIn } from "@/components/animations/fade-in";
import {
  publications,
  publicationYears,
  type Publication,
} from "@/data/publications";

/* ─────────────────────────────────────────
   PUBLICATION ROW
   ───────────────────────────────────────── */

function PublicationRow({ publication, onTagClick, activeTag }: { publication: Publication; onTagClick: (tag: string) => void; activeTag: string | null }) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyBibtex() {
    if (!publication.bibtex) return;
    try {
      await navigator.clipboard.writeText(publication.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked (insecure context, denied permission) — the <pre>
      // below is selectable, so there is still a way to copy.
    }
  }

  // One neutral chip for every type: the badge names the venue kind, it does
  // not rank it.
  const typeBadgeColor = "bg-muted text-foreground-secondary";

  return (
    <article className="py-5 px-4 -mx-4 rounded-xl hover:bg-accent-subtle transition-colors duration-150">
      <div className="flex flex-col sm:flex-row sm:gap-6">
        {/* Left: image thumbnail */}
        {publication.image && (
          <div className="w-full sm:w-44 flex-shrink-0 mb-3 sm:mb-0">
            <Link
              href={`/publications/${publication.id}`}
              aria-label={`Open the page for ${publication.title}`}
              className="relative block w-full sm:w-44 aspect-[16/10] rounded-lg ring-1 ring-border overflow-hidden bg-white shadow-sm group/thumb"
            >
              <Image
                src={publication.image}
                alt={`Figure from ${publication.title}`}
                fill
                className="object-cover transition-all duration-300 group-hover/thumb:scale-105 group-hover/thumb:brightness-[0.97]"
                sizes="(max-width: 640px) 100vw, 176px"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 py-1 text-xs font-medium text-white bg-gradient-to-t from-[#115E59]/90 to-transparent opacity-0 translate-y-1 group-hover/thumb:opacity-100 group-hover/thumb:translate-y-0 transition-all duration-300">
                View paper <ArrowUpRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        )}

        {/* Middle: title + authors + links */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-lg font-semibold leading-snug mb-1.5">
            <Link href={`/publications/${publication.id}`} className="link-subtle">
              {publication.title}
            </Link>
          </h3>

          {/* Authors */}
          <p className="text-sm text-foreground-tertiary leading-relaxed mb-1.5">
            {publication.authors.map((author, i) => (
              <span key={author}>
                <span
                  className={
                    author.toLowerCase().includes("mohamed") &&
                    (author.toLowerCase().includes("dawoud") ||
                      author.toLowerCase().includes("moustafa"))
                      ? "text-foreground font-semibold"
                      : ""
                  }
                >
                  {author}
                </span>
                {i < publication.authors.length - 1 && ", "}
              </span>
            ))}
          </p>

          {/* Venue — the one string a PC member scans for. It previously sat in
              the dim right rail, and below the link row on mobile. */}
          <p className="text-base text-accent font-medium mb-2.5">
            {publication.shortVenue ?? publication.venue}
          </p>

          {/* Links row */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-sm">
            {publication.links.paper && publication.links.paper !== "#" && (
              <a
                href={publication.links.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [Paper]
              </a>
            )}
            {publication.links.pdf && (
              <a
                href={publication.links.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [PDF]
              </a>
            )}
            {publication.links.code && (
              <a
                href={publication.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [Code]
              </a>
            )}
            {publication.links.slides && (
              <a
                href={publication.links.slides}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [Slides]
              </a>
            )}
            {publication.links.video && (
              <a
                href={publication.links.video}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [Video]
              </a>
            )}
            {publication.links.website && (
              <a
                href={publication.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [Website]
              </a>
            )}
            {publication.links.doi && (
              <a
                href={`https://doi.org/${publication.links.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                [DOI]
              </a>
            )}
            <button
              onClick={() => setShowAbstract(!showAbstract)}
              className="text-foreground-quaternary hover:text-foreground transition-colors duration-150 inline-flex items-center gap-0.5"
              aria-expanded={showAbstract}
            >
              {showAbstract ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
              Abstract
            </button>
            {publication.bibtex && (
              <button
                onClick={() => setShowBibtex(!showBibtex)}
                className="text-foreground-quaternary hover:text-foreground transition-colors duration-150 inline-flex items-center gap-0.5"
                aria-expanded={showBibtex}
              >
                {showBibtex ? (
                  <ChevronUp className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
                BibTeX
              </button>
            )}
          </div>

          {publication.press && publication.press.length > 0 && (
            <p className="mt-2.5 font-mono text-xs text-foreground-quaternary leading-relaxed">
              In the news:{" "}
              {publication.press.map((item, i) => (
                <span key={item.href}>
                  {i > 0 && " · "}
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="link-accent">
                    {item.outlet}
                  </a>
                  {item.detail && ` (${item.detail})`}
                </span>
              ))}
            </p>
          )}

          {publication.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {publication.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onTagClick(tag)}
                  aria-pressed={activeTag === tag}
                  className={`font-mono text-xs px-2 py-0.5 rounded-full transition-colors duration-150 ${
                    activeTag === tag
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground-quaternary bg-muted hover:text-accent hover:bg-accent/10"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: type badge, year, citations */}
        <div className="flex sm:flex-col items-start sm:items-end gap-2 sm:gap-1.5 mt-2 sm:mt-0 sm:w-28 flex-shrink-0">
          <div className="flex items-center gap-1.5 flex-wrap sm:justify-end">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-mono font-medium uppercase tracking-wider ${typeBadgeColor}`}>
              {publication.type}
            </span>
            {publication.status && (
              <span className="inline-block px-2 py-0.5 rounded-full text-xs font-mono font-medium uppercase tracking-wider bg-accent/10 dark:bg-accent/15 text-accent">
                {publication.status}
              </span>
            )}
            <span className="font-mono text-xs text-foreground-quaternary">
              {publication.year}
            </span>
            {publication.citations != null && publication.citations > 0 && (
              <span className="font-mono text-xs text-foreground-tertiary bg-muted px-1.5 py-0.5 rounded">
                {publication.citations} cited
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Abstract expand */}
      {showAbstract && (
        <p className="text-base text-foreground-secondary mt-3 pl-4 border-l-2 border-accent max-w-prose leading-relaxed">
          {publication.abstract}
        </p>
      )}

      {/* BibTeX expand */}
      {showBibtex && publication.bibtex && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-xs uppercase tracking-wider text-foreground-quaternary">
              BibTeX
            </span>
            <button
              onClick={copyBibtex}
              className="font-mono text-xs text-foreground-quaternary hover:text-foreground transition-colors duration-150"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="font-mono text-xs leading-relaxed bg-muted rounded-lg p-3 overflow-x-auto text-foreground-secondary">
            {publication.bibtex}
          </pre>
        </div>
      )}
    </article>
  );
}

/* ─────────────────────────────────────────
   MAIN
   ───────────────────────────────────────── */

export function PublicationsContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [showSelected, setShowSelected] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Deep links from tag chips elsewhere (/publications?tag=...). Read after
  // mount so the static HTML still lists every paper for crawlers.
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("tag");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (tag) setSelectedTag(tag);
  }, []);

  const toggleTag = (tag: string | null) => {
    const next = tag && tag !== selectedTag ? tag : null;
    setSelectedTag(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("tag", next);
    else url.searchParams.delete("tag");
    window.history.replaceState(null, "", url);
  };

  const filteredPublications = useMemo(() => {
    let results = publications;
    if (showSelected) results = results.filter((pub) => pub.selected);
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (pub) =>
          pub.title.toLowerCase().includes(query) ||
          pub.authors.some((a) => a.toLowerCase().includes(query)) ||
          pub.venue.toLowerCase().includes(query) ||
          pub.abstract.toLowerCase().includes(query) ||
          pub.tags.some((t) => t.toLowerCase().includes(query))
      );
    }
    if (selectedType !== "all")
      results = results.filter((pub) => pub.type === selectedType);
    if (selectedYear)
      results = results.filter(
        (pub) => pub.year.toString() === selectedYear
      );
    if (selectedTag) results = results.filter((pub) => pub.tags.includes(selectedTag));
    return results;
  }, [searchQuery, selectedType, selectedYear, showSelected, selectedTag]);

  const groupedByYear = useMemo(() => {
    const groups: Record<string, Publication[]> = {};
    for (const pub of filteredPublications) {
      const year = pub.year.toString();
      if (!groups[year]) groups[year] = [];
      groups[year].push(pub);
    }
    return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a));
  }, [filteredPublications]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedType("all");
    setSelectedYear(null);
    setShowSelected(false);
    toggleTag(null);
  };
  const hasFilters =
    searchQuery ||
    selectedType !== "all" ||
    selectedYear ||
    showSelected ||
    selectedTag;

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader title="Publications" />

        {/* Toggle + count */}
        <FadeIn direction="none">
          <div className="flex items-center justify-between mb-8">
            <p className="font-mono text-sm text-foreground-tertiary" aria-live="polite">
              {filteredPublications.length} of {publications.length} publications
              <span className="text-foreground-quaternary">
                {" "}
                &middot; {publicationYears[publicationYears.length - 1]}&ndash;{publicationYears[0]}
              </span>
            </p>
            <div className="flex gap-1 font-mono text-sm">
              <button
                onClick={() => setShowSelected(false)}
                className={`px-3 py-1.5 min-h-[36px] rounded transition-colors duration-150 ${
                  !showSelected
                    ? "text-accent bg-accent/10 dark:bg-accent/15"
                    : "text-foreground-quaternary hover:text-foreground"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setShowSelected(true)}
                className={`px-3 py-1.5 min-h-[36px] rounded transition-colors duration-150 ${
                  showSelected
                    ? "text-accent bg-accent/10 dark:bg-accent/15"
                    : "text-foreground-quaternary hover:text-foreground"
                }`}
              >
                Selected
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Filters */}
        <FadeIn direction="none" delay={0.05}>
          <div className="flex flex-wrap items-center gap-3 mb-10">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-foreground-quaternary" />
              <input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-6 pr-2 py-1.5 text-base bg-transparent border-b border-border focus:border-accent outline-none font-mono placeholder:text-foreground-quaternary transition-colors"
                aria-label="Search publications"
              />
            </div>

            {/* Year */}
            <select
              value={selectedYear || ""}
              onChange={(e) => setSelectedYear(e.target.value || null)}
              className="px-2 py-2 text-base font-mono bg-transparent border border-border rounded text-foreground-secondary focus:ring-1 focus:ring-accent"
              aria-label="Filter by year"
            >
              <option value="">Year</option>
              {publicationYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>

            {/* Type */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-2 py-2 text-base font-mono bg-transparent border border-border rounded text-foreground-secondary focus:ring-1 focus:ring-accent"
              aria-label="Filter by type"
            >
              <option value="all">Type</option>
              <option value="journal">Journal</option>
              <option value="conference">Conference</option>
              <option value="workshop">Workshop</option>
              <option value="preprint">Preprint</option>
            </select>

            {selectedTag && (
              <button
                onClick={() => toggleTag(null)}
                className="inline-flex items-center gap-1.5 font-mono text-sm px-2.5 py-1 rounded-full bg-accent text-accent-foreground"
                aria-label={`Remove topic filter ${selectedTag}`}
              >
                {selectedTag} <X className="w-3.5 h-3.5" />
              </button>
            )}

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-foreground-quaternary hover:text-foreground transition-colors font-mono"
              >
                Clear
              </button>
            )}
          </div>
        </FadeIn>

        {/* Publications list */}
        <div>
          {groupedByYear.length > 0 ? (
            groupedByYear.map(([year, pubs]) => (
              <div key={year} className="mb-10">
                <h2 className="sticky top-16 z-10 -mx-4 px-4 py-2 bg-background/90 backdrop-blur-sm flex items-center gap-4 font-serif text-2xl font-semibold text-foreground tracking-tight mb-2">
                  <span className="tabular-nums">{year}</span>
                  <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-accent/50 via-border to-transparent" />
                </h2>
                <div className="space-y-1">
                  {pubs.map((pub) => (
                    <PublicationRow key={pub.id} publication={pub} onTagClick={toggleTag} activeTag={selectedTag} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <p className="text-foreground-tertiary text-base">
                No publications found matching your criteria.
              </p>
              <button
                onClick={clearFilters}
                className="mt-2 text-base text-accent hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
