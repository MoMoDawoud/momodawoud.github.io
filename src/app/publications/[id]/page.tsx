import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { publications, type Publication } from "@/data/publications";
import { FigureZoom } from "@/components/figure-zoom";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return publications.map((pub) => ({ id: pub.id }));
}

function absolute(url: string) {
  return url.startsWith("/") ? `https://momodawoud.github.io${url}` : url;
}

/* Highwire Press tags: what Google Scholar reads to index a paper page. */
function scholarTags(pub: Publication): Record<string, string | string[]> {
  const tags: Record<string, string | string[]> = {
    citation_title: pub.title,
    citation_author: pub.authors.map((a) => a.replace(/\*$/, "")),
    citation_publication_date: `${pub.year}`,
  };
  if (pub.type === "journal") tags.citation_journal_title = pub.venue;
  else tags.citation_conference_title = pub.venue;
  if (pub.links.pdf) tags.citation_pdf_url = absolute(pub.links.pdf);
  if (pub.links.doi) tags.citation_doi = pub.links.doi;
  tags.citation_abstract_html_url = `https://momodawoud.github.io/publications/${pub.id}`;
  return tags;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const pub = publications.find((p) => p.id === id);
  if (!pub) return { title: "Publication not found" };
  const description = pub.summary ?? pub.abstract.slice(0, 300);
  return {
    title: pub.title,
    description,
    alternates: { canonical: `/publications/${pub.id}` },
    openGraph: {
      title: pub.title,
      description,
      type: "article",
      url: `/publications/${pub.id}`,
      siteName: "Mohamed Moustafa Dawoud",
      locale: "en_US",
      authors: pub.authors,
      images: [
        pub.image
          ? { url: pub.image, alt: pub.title }
          : { url: "/og-card.png", width: 1200, height: 630, alt: pub.title },
      ],
    },
    other: scholarTags(pub),
  };
}

function isOwner(author: string) {
  const a = author.toLowerCase();
  return a.includes("mohamed") && (a.includes("dawoud") || a.includes("moustafa"));
}

export default async function PublicationPage({ params }: PageProps) {
  const { id } = await params;
  const pub = publications.find((p) => p.id === id);
  if (!pub) notFound();

  const links = [
    pub.links.paper && pub.links.paper !== "#" ? { label: "Paper", href: pub.links.paper } : null,
    pub.links.pdf ? { label: "PDF", href: pub.links.pdf } : null,
    pub.links.code ? { label: "Code", href: pub.links.code } : null,
    pub.links.slides ? { label: "Slides", href: pub.links.slides } : null,
    pub.links.video ? { label: "Video", href: pub.links.video } : null,
    pub.links.website ? { label: "Website", href: pub.links.website } : null,
    pub.links.doi ? { label: "DOI", href: `https://doi.org/${pub.links.doi}` } : null,
  ].filter((l): l is { label: string; href: string } => l !== null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    name: pub.title,
    author: pub.authors.map((name) => ({ "@type": "Person", name: name.replace(/\*$/, "") })),
    datePublished: `${pub.year}`,
    isPartOf: { "@type": pub.type === "journal" ? "Periodical" : "Event", name: pub.venue },
    abstract: pub.abstract,
    keywords: pub.tags,
    url: `https://momodawoud.github.io/publications/${pub.id}`,
    ...(pub.links.doi
      ? { identifier: { "@type": "PropertyValue", propertyID: "doi", value: pub.links.doi } }
      : {}),
  };

  return (
    <div className="pt-16 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/publications"
          className="inline-flex items-center gap-1 text-sm font-mono text-foreground-tertiary hover:text-accent transition-colors duration-150 mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All publications
        </Link>

        <p className="font-mono text-sm text-foreground-quaternary mb-2">
          {pub.shortVenue ?? `${pub.venue} ${pub.year}`}
          {pub.status && (
            <span className="uppercase tracking-wider text-xs text-accent ml-2">{pub.status}</span>
          )}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-4">
          {pub.title}
        </h1>
        <p className="text-base text-foreground-secondary leading-relaxed mb-2">
          {pub.authors.map((author, i) => (
            <span key={author}>
              <span className={isOwner(author) ? "font-semibold text-foreground" : ""}>{author}</span>
              {i < pub.authors.length - 1 && ", "}
            </span>
          ))}
        </p>
        <p className="text-sm italic text-foreground-tertiary mb-6">{pub.venue}</p>

        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-base mb-8">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="link-accent">
                [{l.label}]
              </a>
            ))}
          </div>
        )}

        {(pub.figure ?? pub.image) && (
          <FigureZoom src={(pub.figure ?? pub.image)!} alt={`Figure from ${pub.title}`} />
        )}

        <h2 className="text-xl font-bold tracking-tight mb-3">Abstract</h2>
        <p className="text-base text-foreground-secondary leading-relaxed mb-10">{pub.abstract}</p>

        {pub.press && pub.press.length > 0 && (
          <>
            <h2 id="press" className="scroll-mt-24 text-xl font-bold tracking-tight mb-3">In the News</h2>
            <ul className="space-y-1.5 mb-10 text-base">
              {pub.press.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="link-accent font-medium">
                    {item.outlet}
                  </a>
                  {item.detail && <span className="text-foreground-tertiary"> · {item.detail}</span>}
                </li>
              ))}
            </ul>
          </>
        )}

        {pub.bibtex && (
          <>
            <h2 className="text-xl font-bold tracking-tight mb-3">Cite</h2>
            <pre className="text-sm font-mono bg-muted rounded-lg p-4 whitespace-pre-wrap break-words leading-relaxed mb-10">
              {pub.bibtex}
            </pre>
          </>
        )}

        {pub.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {pub.tags.map((tag) => (
              <Link
                key={tag}
                href={`/publications?tag=${encodeURIComponent(tag)}`}
                className="font-mono text-xs text-foreground-quaternary bg-muted px-2 py-0.5 rounded-full hover:text-accent hover:bg-accent/10 transition-colors duration-150"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
