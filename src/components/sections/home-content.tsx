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
  { date: "December 2026", text: "PrivAudit was covered by POLITICO Pro’s California Decoded newsletter (subscribers only), UC Santa Cruz News, The Primary, All About Cookies, and Tech Xplore", mood: "good", links: privauditPress.map((p) => ({ text: p.outlet, href: p.href })) },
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
   SECTION HEADING WITH "VIEW ALL" LINK
   ───────────────────────────────────────── */

function SectionHeading({ title, href, id }: { title: string; href?: string; id?: string }) {
  return (
    <div className="flex items-baseline justify-between mb-6">
      <h2 id={id} className="notebook-section-title">{title}</h2>
      {href && (
        <Link
          href={href}
          className="text-base font-mono text-foreground-tertiary hover:text-accent transition-colors duration-150 flex items-center gap-1"
        >
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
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

export function HomeContent({ recentPosts = [] }: { recentPosts?: RecentPost[] }) {
  const [paperIndex, setPaperIndex] = useState(0);
  const [showAllNews, setShowAllNews] = useState(false);
  const visibleNews = showAllNews ? news : news.slice(0, 2);

  const destinations = [
    ["Publications", "/publications"], ["Substack", siteConfig.social.substack],
    ["Talks", "/talks"], ["Teaching", "/teaching"], ["Mentorship & Service", "/service"],
    ["Blog", "/blog"], ["Scholar", siteConfig.social.googleScholar], ["ORCID", siteConfig.social.orcid],
    ["GitHub", siteConfig.social.github], ["LinkedIn", siteConfig.social.linkedin], ["Email", `mailto:${siteConfig.email}`],
  ];
  const destinationLink = ([label, href]: string[]) => (
    <Link className="gradient-link" key={label} href={href}>{label}</Link>
  );

  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">
      <FadeIn direction="none">
        <header className="front-masthead">
          <Image src="/profile_pic.jpeg" alt={siteConfig.name} width={128} height={128} priority />
          <div>
            <h1>{siteConfig.name}</h1>
            <p>
              I’m a PhD student in Computer Science and Engineering at{" "}
              <a href="https://www.ucsc.edu" target="_blank" rel="noopener noreferrer" className="gradient-link">
                UC Santa Cruz
              </a>
              , co-advised by{" "}
              <a href={siteConfig.advisor.url} target="_blank" rel="noopener noreferrer" className="gradient-link">
                Ram Sundara Raman
              </a>{" "}
              and{" "}
              <a href="https://people.ucsc.edu/~lgilpin/" target="_blank" rel="noopener noreferrer" className="gradient-link">
                Leilani Gilpin
              </a>
              . I’m also a part-time Research Technologist in the Audits Division at the{" "}
              <a href="https://cppa.ca.gov" target="_blank" rel="noopener noreferrer" className="gradient-link">
                California Privacy Protection Agency
              </a>
              , where I work with{" "}
              <a href="https://privacy.ca.gov/2026/02/california-privacy-protection-agency-names-sabrina-boyson-ross-as-chief-auditor/" className="gradient-link">Sabrina Ross</a>
              {" "}and <a href="https://christinahyeung.github.io/" className="gradient-link">Tina Yeung</a>.
            </p>
          </div>
        </header>
        <nav className="front-mobile-nav" aria-label="Quick links">
          {destinations.slice(0, 3).map(destinationLink)}
          <details><summary>More</summary><div>{destinations.slice(3).map(destinationLink)}</div></details>
        </nav>
        <div className="front-columns">
          <section aria-labelledby="front-bio">
            <h2 className="front-label" id="front-bio">Research bio</h2>
            <p className="notebook-prose">AI can introduce new harms, amplify existing ones, and change how personal information is used and shared. My research in <strong>AI safety, privacy, and governance</strong> examines how these risks arise and what safeguards work in practice. I build tools to audit how organizations implement laws and platform policies and to evaluate their effects. My goal is to give regulators, platforms, researchers, and affected communities the evidence to decide where protections are needed and how to improve them. My work spans three areas.</p>
          </section>
        <section className="front-news" aria-labelledby="section-news">
          <h2 className="front-label" id="section-news">Latest news</h2>
          <div className="grid gap-3">
            {visibleNews.map((item, i) => (
              <p
                key={i}
                className="text-base leading-relaxed -mx-3 px-3 py-1.5 rounded-lg text-foreground-secondary hover:bg-accent-subtle transition-colors duration-150"
              >
                <span className="font-semibold text-foreground">{item.date}:</span>{" "}
                {renderNewsText(item)}
              </p>
            ))}
          </div>
          {news.length > 2 && (
            <button
              onClick={() => setShowAllNews(!showAllNews)}
              className="mt-3 text-base gradient-link font-medium"
              aria-expanded={showAllNews}
              aria-label={showAllNews ? "Show fewer news items" : "Show all news items"}
            >
              {showAllNews ? "Show Less" : "See More"}
            </button>
          )}
        </section>
          <nav className="front-directory" aria-label="Explore">
            <h2 className="front-label">Explore</h2>
            <div>{destinations.slice(0, 6).map(destinationLink)}</div>
            <div className="front-social">{destinations.slice(6).map(destinationLink)}</div>
          </nav>
        </div>

        <section className="pt-8 pb-14 sm:pt-10" aria-label="Research areas">
          <div className="notebook-themes">
            <article>
              <h2 className="notebook-theme-title">AI-enabled harm and abuse</h2>
              <p className="leading-relaxed text-foreground-secondary">I study how generative AI expands the reach of online abuse and where platforms can intervene. I examined how sellers advertised deepfake services on a mainstream marketplace (<a href="https://www.ndss-symposium.org/ndss-paper/from-underground-to-mainstream-marketplaces-measuring-ai-enabled-nsfw-deepfakes-on-fiverr/" className="gradient-link">USEC ’26</a>). I also studied the potential for platform governance measures, such as model takedowns, to prevent AI-generated nonconsensual intimate imagery.</p>
            </article>
            <article>
              <h2 className="notebook-theme-title">Scalable tools for regulatory auditing</h2>
              <p className="leading-relaxed text-foreground-secondary">I build tools that help researchers and regulators audit how organizations put laws into practice at scale. In my work on the California Consumer Privacy Act (CCPA), I compared websites’ privacy disclosures with their cookie tracking practices (<a href="https://doi.org/10.1145/3830454.3846679" className="gradient-link">CCS ’26</a>). I also studied how websites implemented U.S. state age-verification laws and how those choices shaped where people accessed adult content online (USENIX Security ’27).</p>
            </article>
            <article>
              <h2 className="notebook-theme-title">Agentic safety and privacy</h2>
              <p className="leading-relaxed text-foreground-secondary">I’m exploring how to design and evaluate AI agents that respect <strong>contextual privacy</strong> across tasks and jurisdictions.</p>
            </article>
          </div>
        </section>
      </FadeIn>

      <div>
        {/* ═══════════════════════════════════════
            WORK IN PROGRESS
            ═══════════════════════════════════════ */}
        <FadeIn direction="none" delay={0.08}>
          <section className="mb-16" aria-labelledby="section-wip">
            <SectionHeading title="Work in Progress" id="section-wip" />
            <div className="grid gap-7 lg:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="border-t-2 border-accent pt-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-1">
                    <h3 className="notebook-entry-title">
                      {project.title}
                    </h3>
                    <span className="font-mono text-sm uppercase tracking-wider text-accent border border-accent/40 rounded px-1.5 py-0.5 flex-shrink-0">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-base text-foreground-tertiary leading-relaxed mb-2">
                    {highlightName(project.authors.join(", "))}
                  </p>
                  <p className="notebook-entry-prose text-foreground-secondary mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-sm text-foreground-quaternary bg-muted px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* ── divider ── */}
        <hr className="border-border mb-16" />

        {/* ═══════════════════════════════════════
            PUBLICATIONS
            ═══════════════════════════════════════ */}
        <section className="mb-16" aria-labelledby="section-publications">
          <SectionHeading title="Publications" href="/publications" id="section-publications" />

          <div className="front-publications">
          <figure className="notebook-plate">
            <div className="notebook-sheet">
              <a href={paperIndex === 0 ? "https://doi.org/10.1145/3830454.3846679" : "/publications/pdfs/fiverr-deepfakes-2026.pdf"}>
                <Image src={paperIndex === 0 ? "/publications/covers/privaudit.jpg" : "/publications/covers/fiverr.jpg"}
                  width={850} height={1100} sizes="(min-width: 960px) 29vw, 75vw"
                  alt={paperIndex === 0 ? "Read PrivAudit, the CCS 2026 paper" : "Read the USEC 2026 paper on deepfake services"} />
              </a>
            </div>
            <figcaption>
              <span aria-live="polite">{paperIndex === 0 ? "PrivAudit · CCS ’26" : "Deepfake services · USEC ’26"}</span>
              <div className="flex gap-2" aria-label="Choose a featured paper" role="group">
                {["PrivAudit", "Deepfake services"].map((paper, index) => (
                  <button key={paper} type="button" aria-label={paper} aria-pressed={paperIndex === index}
                    onClick={() => setPaperIndex(index)}>{index + 1}</button>
                ))}
              </div>
            </figcaption>
          </figure>
          <div className="space-y-4">
            {selectedPublications.map((pub) => (
              <FadeIn key={pub.id} direction="none" delay={0.02}>
                {/* A div, not a wrapping <a>: the footer carries more than one
                    link, and anchors cannot nest. */}
                <div className="group card-hover flex flex-col sm:flex-row gap-5 border-t-2 border-accent pt-5 hover:border-accent/30 hover:bg-accent-subtle">
                  {/* Thumbnail */}
                  <a
                    href={pub.links.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block w-full md:w-64 md:flex-shrink-0 md:self-start aspect-[16/10] rounded-lg overflow-hidden bg-muted border border-border"
                  >
                    <Image
                      src={pub.image ?? ''}
                      alt=""
                      fill
                      className="object-contain bg-white"
                      sizes="(max-width: 767px) 100vw, 304px"
                    />
                  </a>

                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-sm text-foreground-quaternary tabular-nums">
                      {pub.year}
                    </span>
                    <h3 className="notebook-entry-title mb-1">
                      <a
                        href={pub.links.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group-hover:text-accent transition-colors duration-150"
                      >
                        {pub.title}
                      </a>
                    </h3>
                    <p className="text-base text-foreground-tertiary leading-relaxed mb-1">
                      {highlightName(pub.authors.join(', '))}
                    </p>
                    <p className="text-base italic text-foreground-quaternary mb-2">
                      {pub.shortVenue ?? pub.venue}
                      {pub.status && (
                        <span className="not-italic font-mono uppercase tracking-wider text-sm text-accent ml-2">
                          {pub.status}
                        </span>
                      )}
                    </p>
                    <p className="notebook-entry-prose text-foreground-secondary mb-2">
                      {pub.summary ?? pub.abstract}
                    </p>
                    <div className="flex flex-wrap gap-x-5 text-base font-mono">
                      <a
                        href={pub.links.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gradient-link"
                      >
                        [Paper]
                      </a>
                      {pub.links.code && (
                        <a
                          href={pub.links.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gradient-link"
                        >
                          [Code]
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          </div>
        </section>

        {/* ── divider ── */}
        <hr className="border-border mb-16" />

        {/* ═══════════════════════════════════════
            RECENT POSTS
            ═══════════════════════════════════════ */}
        <FadeIn direction="none" delay={0.09}>
          <section className="mb-16" aria-labelledby="section-posts">
            <SectionHeading title="Recent Posts" href="/blog" id="section-posts" />
            <div className="space-y-2">
              {[
                ...recentPosts.map((p) => ({
                  key: p.slug,
                  title: p.title,
                  date: p.date,
                  description: p.description,
                  href: `/blog/${p.slug}`,
                  external: false,
                  readingTime: p.readingTime as number | undefined,
                })),
                ...substackPosts.map((p) => ({
                  key: p.href,
                  title: p.title,
                  date: p.date,
                  description: p.subtitle,
                  href: p.href,
                  external: true,
                  readingTime: undefined as number | undefined,
                })),
              ]
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 5)
                .map((post) => {
                  const body = (
                    <>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                        <span className="font-mono text-sm text-foreground-quaternary tabular-nums">
                          {formatPostDate(post.date, "short")}
                        </span>
                        {post.readingTime != null && (
                          <>
                            <span className="text-foreground-quaternary">·</span>
                            <span className="font-mono text-sm text-foreground-quaternary">
                              {post.readingTime} min read
                            </span>
                          </>
                        )}
                        {post.external && (
                          <>
                            <span className="text-foreground-quaternary">·</span>
                            <span className="font-mono text-sm uppercase tracking-wider text-accent">
                              Substack
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="notebook-entry-title group-hover:text-accent transition-colors duration-150">
                        {post.title}
                      </h3>
                      {post.description && (
                        <p className="notebook-entry-prose text-foreground-secondary mt-2">
                          {post.description}
                        </p>
                      )}
                    </>
                  );
                  const cls =
                    "group block border-t border-border px-2 py-5 hover:bg-accent-subtle transition-colors duration-150";
                  return post.external ? (
                    <a
                      key={post.key}
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      {body}
                    </a>
                  ) : (
                    <Link key={post.key} href={post.href} className={cls}>
                      {body}
                    </Link>
                  );
                })}
            </div>
          </section>
        </FadeIn>

        {/* ── divider ── */}
        <hr className="border-border mb-16" />

        {/* ═══════════════════════════════════════
            LET'S COLLABORATE
            ═══════════════════════════════════════ */}
        <FadeIn direction="none" delay={0.1}>
          <section className="mb-16" aria-labelledby="section-collaborate">
            <h2 id="section-collaborate" className="notebook-section-title mb-3">
              Let&apos;s Collaborate
            </h2>
            <p className="notebook-entry-prose text-foreground-secondary mb-5">
              I welcome research collaborations and enjoy mentoring students finding their path. If something here resonated, I&apos;d love to connect.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-accent/30 text-base font-medium transition-colors duration-150 hover:bg-accent-subtle"
            >
              Get in touch <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </section>
        </FadeIn>

      </div>
    </div>
  );
}
