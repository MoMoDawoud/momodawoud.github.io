"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { formatPostDate } from "@/lib/utils";
import { publications } from "@/data/publications";
import { substackPosts } from "@/data/substack";
import { projects } from "@/data/projects";
import { FadeIn } from "@/components/animations/fade-in";

/* ─────────────────────────────────────────
   DATA
   ───────────────────────────────────────── */

const privauditPress = publications.find((p) => p.id === "privaudit-ccpa-2026")?.press ?? [];

const news: { date: string; text: string; mood?: "good" | "bad"; title?: string; links?: { text: string; href: string }[] }[] = [
  { date: "December 2026", text: "PrivAudit was covered by POLITICO Pro’s California Decoded (“Cyber-proofing California”), UC Santa Cruz News, The Primary, All About Cookies, and Tech Xplore", mood: "good", links: privauditPress.map((p) => ({ text: p.outlet, href: p.href })) },
  { date: "December 2026", text: "Our paper The Impact of US Age Verification Laws on Adult Content Consumption has been accepted at USENIX Security 2027! 🎉🎉", mood: "good", title: "The Impact of US Age Verification Laws on Adult Content Consumption" },
  { date: "December 2026", text: "Joined the Program Committee of USEC 2027, the 17th Workshop on Usable Security and Privacy", mood: "good" },
  { date: "November 2026", text: "Invited to serve on the Program Committee of USENIX PEPR 2027", mood: "good" },
  { date: "November 2026", text: "Delivered two guest lectures for CSE 253: Network Security at UC Santa Cruz", mood: "good" },
  { date: "November 2026", text: "Presented PrivAudit at IETF 127 in the IRTF Measurement and Analysis for Protocols Research Group (MAPRG)", mood: "good", links: [{ text: "IETF 127", href: "https://datatracker.ietf.org/meeting/127/materials/agenda-127-maprg" }] },
  { date: "October 2026", text: "Invited to serve as a reviewer for ICWSM 2027 and ACM FAccT 2027", mood: "good" },
  { date: "August 2026", text: "Our paper PrivAudit: A Dual-Lens Auditing Framework for Website Privacy Practices under the CCPA has been accepted at ACM CCS 2026! 🎉🎉", mood: "good", title: "PrivAudit: A Dual-Lens Auditing Framework for Website Privacy Practices under the CCPA" },
  { date: "June 2026", text: "Joined the California Privacy Protection Agency (CPPA) as a part-time Research Technologist in the Audits Division!", mood: "good" },
  { date: "March 2026", text: "Paper rejected from IMC 2026. Back to the drawing board", mood: "bad" },
  { date: "March 2026", text: "Completed my Master of Science in Computer Science & Engineering at UC Santa Cruz, en route to the PhD!", mood: "good" },
  { date: "March 2026", text: "Attended the 4th Annual Bay Area HCI Gathering at Santa Clara University" },
  { date: "February 2026", text: "Presented our Fiverr deepfakes paper at USEC 2026 (co-located with NDSS) in San Diego", mood: "good" },
  { date: "February 2026", text: "Our paper From Underground to Mainstream Marketplaces: Measuring AI-Enabled NSFW Deepfakes on Fiverr has been accepted at USEC 2026! 🎉🎉", mood: "good", title: "From Underground to Mainstream Marketplaces: Measuring AI-Enabled NSFW Deepfakes on Fiverr" },
  { date: "February 2026", text: "Launched Egyptians in CS Research with Badr AlKhamissi, a directory of 262 researchers across 16 research tracks!", mood: "good" },
  { date: "November 2025", text: "Paper rejected from PETS. Not this cycle; the reviews went into the next version", mood: "bad" },
  { date: "June 2025", text: "Joined the CSE PhD program at UC Santa Cruz, advised by Prof. Ram Sundara Raman!", mood: "good" },
  { date: "April 2025", text: "Featured in the Dartmouth Guarini School Student Spotlight!", mood: "good" },
  { date: "February 2025", text: "Selected as an AAAS CASE Workshop Delegate, representing Dartmouth in Washington, D.C.! 🎉🎉", mood: "good" },
  { date: "February 2025", text: "Attended NDSS 2025 and USEC 2025 in San Diego" },
  { date: "January 2025", text: "Our paper Vendor communication themes in darknet Ransomware-as-a-Service (RaaS) advertisements has been published in Computers in Human Behavior! 🎉🎉", mood: "good", title: "Vendor communication themes in darknet Ransomware-as-a-Service (RaaS) advertisements" },
  { date: "January 2025", text: "Employed by Dartmouth as the Lead Graduate Teaching Assistant for COSC 55: Security & Privacy", mood: "good" },
  { date: "September 2024", text: "Joined MBZUAI as a Research Associate, working on combating deepfakes and responsible AI" },
  { date: "August 2024", text: "Our paper DVa: Extracting Victims and Abuse Vectors from Android Accessibility Malware has been published at USENIX Security 2024! 🎉🎉", mood: "good", title: "DVa: Extracting Victims and Abuse Vectors from Android Accessibility Malware" },
];

const selectedPublications = publications.filter((p) => p.selected);

/* ─────────────────────────────────────────
   HELPERS
   ───────────────────────────────────────── */

// Bold only the site owner. Matching on "mohamed" alone bolds co-authors who
// share the given name, so require a surname match too — same predicate as
// publications-content.tsx. Splits on ", " because the homepage stores authors
// as one string rather than the string[] in publications.ts.
function isOwner(author: string) {
  const a = author.toLowerCase();
  return a.includes("mohamed") && (a.includes("dawoud") || a.includes("moustafa"));
}

/* Render a news line: italicize the paper title, and link each link's text. */
function renderNewsText(item: (typeof news)[number]) {
  const marks = [
    ...(item.title ? [{ text: item.title }] : []),
    ...(item.links ?? []),
  ].filter((m) => item.text.includes(m.text));
  if (marks.length === 0) return item.text;
  const pattern = new RegExp(`(${marks.map((m) => m.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return item.text.split(pattern).map((part, i) => {
    const mark = marks.find((m) => m.text === part);
    if (!mark) return part;
    return "href" in mark ? (
      <a key={i} href={mark.href} target="_blank" rel="noopener noreferrer" className="gradient-link">
        {part}
      </a>
    ) : (
      <em key={i}>{part}</em>
    );
  });
}

function highlightName(authors: string) {
  const parts = authors.split(", ");
  return parts.map((author, i) => (
    <span key={i}>
      <span className={isOwner(author) ? "font-semibold" : ""}>{author}</span>
      {i < parts.length - 1 && ", "}
    </span>
  ));
}


/* ─────────────────────────────────────────
   LAYOUT PIECES
   ───────────────────────────────────────── */

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function Section({ id, title, href, linkLabel = "View all", children }: {
  id: string; title: string; href?: string; linkLabel?: string; children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-8 mt-14">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id={id} className="font-serif text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{title}</h2>
        {href && (
          <Link href={href} className="flex items-center gap-1 text-sm text-foreground-tertiary transition-colors duration-150 hover:text-accent">
            {linkLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/* "December 2026" -> "Dec 2026" for the narrow date column. */
function shortDate(date: string) {
  const [month, year] = date.split(" ");
  return year ? `${month.slice(0, 3)} ${year}` : date;
}

/* ─────────────────────────────────────────
   MAIN
   ───────────────────────────────────────── */

interface RecentPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  readingTime: number;
}

const researchAreas = [
  {
    title: "AI-enabled harm and abuse",
    body: (
      <>
        I study how generative AI expands the reach of online abuse and where platforms can intervene. I examined how sellers advertised deepfake services on a mainstream marketplace (<a href="https://www.ndss-symposium.org/ndss-paper/from-underground-to-mainstream-marketplaces-measuring-ai-enabled-nsfw-deepfakes-on-fiverr/" {...external} className="gradient-link">USEC ’26</a>). I also studied the potential for platform governance measures, such as model takedowns, to prevent AI-generated nonconsensual intimate imagery.
      </>
    ),
  },
  {
    title: "Scalable tools for regulatory auditing",
    body: (
      <>
        I build tools that help researchers and regulators audit how organizations put laws into practice at scale. In my work on the California Consumer Privacy Act (CCPA), I compared websites’ privacy disclosures with their cookie tracking practices (<a href="https://doi.org/10.1145/3830454.3846679" {...external} className="gradient-link">CCS ’26</a>). I also studied how websites implemented U.S. state age-verification laws and how those choices shaped where people accessed adult content online (USENIX Security ’27).
      </>
    ),
  },
  {
    title: "Agentic safety and privacy",
    body: (
      <>
        I’m exploring how to design and evaluate AI agents that respect <strong>contextual privacy</strong> across tasks and jurisdictions.
      </>
    ),
  },
];

const profileLinks: [string, string][] = [
  ["Google Scholar", siteConfig.social.googleScholar],
  ["ORCID", siteConfig.social.orcid],
  ["GitHub", siteConfig.social.github],
  ["LinkedIn", siteConfig.social.linkedin],
  ["Substack", siteConfig.social.substack],
  ["Email", `mailto:${siteConfig.email}`],
];

const NEWS_PREVIEW = 5;

export function HomeContent({ recentPosts = [] }: { recentPosts?: RecentPost[] }) {
  const [showAllNews, setShowAllNews] = useState(false);
  const visibleNews = showAllNews ? news : news.slice(0, NEWS_PREVIEW);

  const posts = [
    ...recentPosts.map((p) => ({
      key: p.slug, title: p.title, date: p.date, href: `/blog/${p.slug}`, external: false,
    })),
    ...substackPosts.map((p) => ({
      key: p.href, title: p.title, date: p.date, href: p.href, external: true,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      {/* ── Intro ── */}
      <FadeIn direction="none">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          <Image
            src="/profile_pic.jpeg"
            alt={siteConfig.name}
            width={144}
            height={144}
            priority
            className="h-28 w-28 flex-shrink-0 rounded-full object-cover sm:h-36 sm:w-36"
          />
          <div>
            <h1 className="font-serif text-[2.1rem] font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
              {siteConfig.name}
            </h1>
            <p className="mt-1.5 text-base text-foreground-tertiary">
              PhD student, UC Santa Cruz · Research Technologist, California Privacy Protection Agency
            </p>
            <nav aria-label="Profiles" className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.95rem]">
              {profileLinks.map(([label, href]) => (
                <a key={label} href={href} {...(href.startsWith("mailto:") ? {} : external)} className="gradient-link">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <div className="mt-8 space-y-4 text-[1.0625rem] leading-relaxed text-foreground-secondary">
          <p>
            I’m a PhD student in Computer Science and Engineering at{" "}
            <a href="https://www.ucsc.edu" {...external} className="gradient-link">UC Santa Cruz</a>
            , co-advised by{" "}
            <a href={siteConfig.advisor.url} {...external} className="gradient-link">Ram Sundara Raman</a>{" "}
            and{" "}
            <a href="https://people.ucsc.edu/~lgilpin/" {...external} className="gradient-link">Leilani Gilpin</a>
            . I’m also a part-time Research Technologist in the Audits Division at the{" "}
            <a href="https://cppa.ca.gov" {...external} className="gradient-link">California Privacy Protection Agency</a>
            , where I work with{" "}
            <a href="https://privacy.ca.gov/2026/02/california-privacy-protection-agency-names-sabrina-boyson-ross-as-chief-auditor/" {...external} className="gradient-link">Sabrina Ross</a>
            {" "}and{" "}
            <a href="https://christinahyeung.github.io/" {...external} className="gradient-link">Tina Yeung</a>.
          </p>
          <p>
            AI can introduce new harms, amplify existing ones, and change how personal information is used and shared. My research in <strong className="text-foreground">AI safety, privacy, and governance</strong> examines how these risks arise and what safeguards work in practice. I build tools to audit how organizations implement laws and platform policies and to evaluate their effects. My goal is to give regulators, platforms, researchers, and affected communities the evidence to decide where protections are needed and how to improve them.
          </p>
        </div>
      </FadeIn>

      {/* ── Research ── */}
      <Section id="section-research" title="Research">
        <ol className="space-y-6">
          {researchAreas.map((area, i) => (
            <li key={area.title} className="grid grid-cols-[1.75rem_1fr] gap-x-2">
              <span className="font-mono text-sm leading-7 text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg font-semibold leading-7">{area.title}</h3>
                <p className="mt-1 text-[1.0625rem] leading-relaxed text-foreground-secondary">{area.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── News ── */}
      <Section id="section-news" title="News">
        <ul className="space-y-3">
          {visibleNews.map((item, i) => (
            <li key={i} className="grid gap-x-5 sm:grid-cols-[5.5rem_1fr]">
              <span className="font-mono text-sm leading-7 text-foreground-quaternary tabular-nums">{shortDate(item.date)}</span>
              <p className="leading-7 text-foreground-secondary">{renderNewsText(item)}</p>
            </li>
          ))}
        </ul>
        {news.length > NEWS_PREVIEW && (
          <button
            onClick={() => setShowAllNews(!showAllNews)}
            className="mt-4 text-sm font-medium gradient-link"
            aria-expanded={showAllNews}
          >
            {showAllNews ? "Show less" : `Show all ${news.length} items`}
          </button>
        )}
      </Section>

      {/* ── Selected publications ── */}
      <Section id="section-publications" title="Selected publications" href="/publications" linkLabel="All publications">
        <ul className="space-y-9">
          {selectedPublications.map((pub) => (
            <li key={pub.id} className="flex flex-col gap-4 sm:flex-row sm:gap-6">
              {pub.image && (
                <a
                  href={pub.links.paper}
                  {...external}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block aspect-[16/10] w-full flex-shrink-0 overflow-hidden rounded-md border border-border bg-white sm:w-44"
                >
                  <Image src={pub.image} alt="" fill className="object-contain" sizes="(max-width: 639px) 100vw, 176px" />
                </a>
              )}
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug">
                  <a href={pub.links.paper} {...external} className="transition-colors duration-150 hover:text-accent">
                    {pub.title}
                  </a>
                </h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-foreground-tertiary">
                  {highlightName(pub.authors.join(", "))}
                </p>
                <p className="mt-0.5 text-[0.95rem] text-foreground-secondary">
                  <span className="italic">{pub.shortVenue ?? pub.venue}</span>
                  {pub.status && <span className="ml-2 font-mono text-xs uppercase tracking-wider text-accent">{pub.status}</span>}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
                  {pub.links.paper && <a href={pub.links.paper} {...external} className="link-accent">[Paper]</a>}
                  {pub.links.pdf && <a href={pub.links.pdf} {...external} className="link-accent">[PDF]</a>}
                  {pub.links.code && <a href={pub.links.code} {...external} className="link-accent">[Code]</a>}
                </div>
                {pub.press && pub.press.length > 0 && (
                  <p className="mt-2 text-sm leading-relaxed text-foreground-tertiary">
                    In the news:{" "}
                    {pub.press.map((item, i) => (
                      <span key={item.href}>
                        {i > 0 && " · "}
                        <a href={item.href} {...external} className="gradient-link">{item.outlet}</a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Work in progress ── */}
      <Section id="section-wip" title="Work in progress">
        <ul className="space-y-7">
          {projects.map((project) => (
            <li key={project.title}>
              <h3 className="text-lg font-semibold leading-snug">
                {project.title}
                <span className="ml-2 inline-block whitespace-nowrap align-middle font-mono text-xs font-normal uppercase tracking-wider text-accent">{project.status}</span>
              </h3>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-foreground-tertiary">
                {highlightName(project.authors.join(", "))}
              </p>
              <p className="mt-2 leading-relaxed text-foreground-secondary">{project.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Writing ── */}
      {posts.length > 0 && (
        <Section id="section-posts" title="Writing" href="/blog" linkLabel="All posts">
          <ul className="divide-y divide-border">
            {posts.map((post) => {
              const inner = (
                <>
                  <span className="font-mono text-sm whitespace-nowrap text-foreground-quaternary tabular-nums sm:w-28 sm:flex-shrink-0">
                    {formatPostDate(post.date, "short")}
                  </span>
                  <span className="font-medium transition-colors duration-150 group-hover:text-accent">
                    {post.title}
                    {post.external && <span className="ml-2 font-mono text-xs uppercase tracking-wider text-foreground-quaternary">Substack</span>}
                  </span>
                </>
              );
              const cls = "group flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5";
              return (
                <li key={post.key}>
                  {post.external ? (
                    <a href={post.href} {...external} className={cls}>{inner}</a>
                  ) : (
                    <Link href={post.href} className={cls}>{inner}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {/* ── Contact ── */}
      <Section id="section-contact" title="Get in touch">
        <p className="leading-relaxed text-foreground-secondary">
          I welcome research collaborations and enjoy mentoring students finding their path. If something here resonated, email me at{" "}
          <a href={`mailto:${siteConfig.email}`} className="gradient-link">{siteConfig.email}</a>.
        </p>
      </Section>
    </div>
  );
}
