"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Briefcase, FileText, FileX, GraduationCap, Mic, Newspaper, Sparkles, Users, type LucideIcon } from "lucide-react";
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
  { date: "December 2026", text: "Our USENIX Security 2027 paper The Impact of US Age Verification Laws on Adult Content Consumption is now on arXiv, with an interactive website to explore the results", mood: "good", title: "The Impact of US Age Verification Laws on Adult Content Consumption", links: [{ text: "arXiv", href: "https://arxiv.org/abs/2612.35940" }, { text: "Website", href: "https://age-verification.usenix27.workers.dev" }] },
  { date: "December 2026", text: "Our paper Attack, Defense and AI: A First-Look Measurement of the php2shell Emergency has been accepted at PAM 2027! 🎉🎉", mood: "good", title: "Attack, Defense and AI: A First-Look Measurement of the php2shell Emergency" },
  { date: "December 2026", text: "PrivAudit was covered by POLITICO Pro’s California Decoded (“Cyber-proofing California”), UC Santa Cruz News, The Primary, All About Cookies, Tech Xplore, and TechRepublic", mood: "good", links: privauditPress.map((p) => ({ text: p.outlet, href: p.href })) },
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

/* Icon per news item, inferred from its wording so entries need no extra field. */
function newsIcon(text: string): { Icon: LucideIcon; label: string } {
  const t = text.toLowerCase();
  if (t.includes("covered by")) return { Icon: Newspaper, label: "Press" };
  if (t.includes("rejected")) return { Icon: FileX, label: "Rejection" };
  if (t.includes("accepted") || t.includes("published")) return { Icon: FileText, label: "Paper" };
  if (t.includes("presented") || t.includes("lecture")) return { Icon: Mic, label: "Talk" };
  if (t.includes("committee") || t.includes("reviewer") || t.includes("selected") || t.includes("featured")) return { Icon: Award, label: "Recognition" };
  if (t.includes("phd") || t.includes("master")) return { Icon: GraduationCap, label: "Education" };
  if (t.includes("joined") || t.includes("employed")) return { Icon: Briefcase, label: "Role" };
  if (t.includes("launched")) return { Icon: Sparkles, label: "Launch" };
  return { Icon: Users, label: "Event" };
}

const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
/* "New" = the item's month started under 45 days ago. Month-level dates, so
   this is approximate by design. */
function isRecent(date: string, now: Date) {
  const [m, y] = date.toLowerCase().split(" ");
  const start = new Date(Number(y), MONTHS.indexOf(m), 1);
  const days = (now.getTime() - start.getTime()) / 86400000;
  return days >= 0 && days < 45;
}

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
    <div className="flex items-end justify-between mb-7">
      <h2 id={id} className="section-heading text-2xl font-bold tracking-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          className="group/va text-sm font-mono text-accent hover:text-foreground transition-colors duration-150 flex items-center gap-1 pb-2"
        >
          View all <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/va:translate-x-0.5" />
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
  const [showAllNews, setShowAllNews] = useState(false);
  // Today's date on the client only (null during static render), so the
  // NEW pill tracks the visitor's date rather than the build date.
  const today = useSyncExternalStore(
    () => () => {},
    () => Math.floor(Date.now() / 86400000),
    () => null
  );
  const now = today === null ? null : new Date(today * 86400000);
  const visibleNews = showAllNews ? news : news.slice(0, 4);

  return (
    <div className="pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══════════════════════════════════════
            PROFILE
            ═══════════════════════════════════════ */}
        <FadeIn direction="none">
          <section className="pb-12 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
            {/* Profile photo with 3D tilt */}
            <div className="flex-shrink-0">
              <div className="group/photo w-52 h-52 sm:w-72 sm:h-72 rounded-2xl overflow-hidden ring-1 ring-border hover:ring-2 hover:ring-accent/60 transition-all duration-300 shadow-[0_8px_30px_rgba(15,23,42,0.10)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
                {/* Teal duotone at rest; the colour photo fades in on hover. */}
                <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover/photo:scale-[1.04]">
                  <Image
                    src="/profile_duotone.jpg"
                    alt={siteConfig.name}
                    width={288}
                    height={288}
                    className="object-cover w-full h-full"
                    priority
                  />
                  <Image
                    src="/profile_pic.jpeg"
                    alt=""
                    aria-hidden="true"
                    width={288}
                    height={288}
                    className="absolute inset-0 object-cover w-full h-full opacity-0 group-hover/photo:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </div>

              {/* Profile links sit under the photo, the way most academic
                  homepages keep contact and profiles beside the portrait,
                  so they are visible without reading the whole bio. */}
              <nav aria-label="Profiles" className="mt-4 w-52 sm:w-72">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-base">
                  {[
                    { label: "Scholar", href: siteConfig.social.googleScholar },
                    { label: "ORCID", href: siteConfig.social.orcid },
                    { label: "GitHub", href: siteConfig.social.github },
                    { label: "LinkedIn", href: siteConfig.social.linkedin },
                    { label: "Substack", href: siteConfig.social.substack },
                    { label: "Email", href: `mailto:${siteConfig.email}` },
                  ].map((l) => (
                    <li key={l.label} className="flex items-center gap-2 min-w-0">
                      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-accent/70 flex-shrink-0" />
                      <a
                        href={l.href}
                        {...(l.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        className="gradient-link text-foreground-tertiary"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Bio */}
            <div className="text-center sm:text-left">
              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] mb-1">
                {siteConfig.name}
              </h1>
              <p
                lang="ar"
                dir="rtl"
                className="font-[family-name:var(--font-arabic)] text-3xl sm:text-4xl text-accent leading-snug mb-3 text-center sm:text-left"
              >
                محمد مصطفى داود
              </p>

              {/* Affiliation badge */}
              <p className="font-mono text-sm text-accent tracking-wide mb-5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mr-2 align-middle" />
                PhD Student · UC Santa Cruz
              </p>


              <div className="space-y-4 max-w-[90ch] text-base text-foreground-secondary leading-relaxed text-left">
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
                <p>
                  AI can introduce new harms, amplify existing ones, and change how personal information is used and shared. My research in <strong>AI safety, privacy, and governance</strong> examines how these risks arise and what safeguards work in practice. I build tools to audit how organizations implement laws and platform policies and to evaluate their effects. My goal is to give regulators, platforms, researchers, and affected communities the evidence to decide where protections are needed and how to improve them. My work spans three areas.
                </p>
                <ol className="list-decimal space-y-3 pl-5 text-left marker:font-semibold marker:text-accent">
                  <li>
                    <strong>AI-enabled harm and abuse.</strong> I study how generative AI expands the reach of online abuse and where platforms can intervene. I examined how sellers advertised deepfake services on a mainstream marketplace (<a href="https://www.ndss-symposium.org/ndss-paper/from-underground-to-mainstream-marketplaces-measuring-ai-enabled-nsfw-deepfakes-on-fiverr/" className="gradient-link">USEC ’26</a>). I also studied the potential for platform governance measures, such as model takedowns, to prevent AI-generated nonconsensual intimate imagery.
                  </li>
                  <li>
                    <strong>Scalable tools for regulatory auditing.</strong> I build tools that help researchers and regulators audit how organizations put laws into practice at scale. In my work on the California Consumer Privacy Act (CCPA), I compared websites’ privacy disclosures with their cookie tracking practices (<a href="https://doi.org/10.1145/3830454.3846679" className="gradient-link">CCS ’26</a>). I also studied how websites implemented U.S. state age-verification laws and how those choices shaped where people accessed adult content online (USENIX Security ’27).
                  </li>
                  <li>
                    <strong>Agentic safety and privacy.</strong> I’m exploring how to design and evaluate AI agents that respect <strong>contextual privacy</strong> across tasks and jurisdictions.
                  </li>
                </ol>
              </div>

              {/* Press: one compact line, outlets come from publications.ts */}
              {privauditPress.length > 0 && (
                <p className="mt-5 max-w-[90ch] text-sm text-foreground-tertiary leading-relaxed text-left">
                  <span className="font-mono uppercase tracking-wider text-xs text-accent mr-2">In the news</span>
                  {privauditPress.map((p, i) => (
                    <span key={p.href}>
                      {i > 0 && <span className="text-foreground-quaternary"> · </span>}
                      <a href={p.href} target="_blank" rel="noopener noreferrer" className="gradient-link">
                        {p.outlet}
                      </a>
                    </span>
                  ))}
                  <span className="text-foreground-quaternary"> (</span>
                  <Link href="/publications/privaudit-ccpa-2026" className="gradient-link">PrivAudit</Link>
                  <span className="text-foreground-quaternary">)</span>
                </p>
              )}
            </div>
          </section>
        </FadeIn>


        {/* ═══════════════════════════════════════
            NEWS
            ═══════════════════════════════════════ */}
        <FadeIn direction="none" delay={0.05}>
          <section className="mb-16 reveal" aria-labelledby="section-news">
            <SectionHeading title="News" id="section-news" />
            <div className="space-y-0.5">
              {visibleNews.map((item, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed -mx-3 px-3 py-2 rounded-lg text-foreground-secondary hover:bg-accent-subtle transition-colors duration-150 sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-x-6"
                >
                  <span className="font-semibold text-foreground sm:font-medium sm:text-accent sm:tabular-nums">
                    {item.date}<span className="sm:hidden">:</span>
                  </span>{" "}
                  <span className="flex gap-3 items-start">
                    {(() => {
                      const { Icon, label } = newsIcon(item.text);
                      return (
                        <span title={label} className="mt-[0.3em] flex-shrink-0 inline-flex items-center justify-center w-[1.6em] h-[1.6em] rounded-md bg-accent/10 dark:bg-accent/15 text-accent">
                          <Icon className="w-[0.95em] h-[0.95em]" aria-hidden="true" />
                          <span className="sr-only">{label}:</span>
                        </span>
                      );
                    })()}
                    <span>
                      {now && isRecent(item.date, now) && <span className="news-new">NEW</span>}
                      {renderNewsText(item)}
                    </span>
                  </span>
                </p>
              ))}
            </div>
            {news.length > 4 && (
              <button
                onClick={() => setShowAllNews(!showAllNews)}
                className="mt-4 text-base gradient-link font-medium"
                aria-expanded={showAllNews}
                aria-label={showAllNews ? "Show fewer news items" : "Show all news items"}
              >
                {showAllNews ? "Show Less" : "See More"}
              </button>
            )}
          </section>
        </FadeIn>

        {/* ═══════════════════════════════════════
            WORK IN PROGRESS
            ═══════════════════════════════════════ */}
        <FadeIn direction="none" delay={0.08}>
          <section className="mb-16 reveal" aria-labelledby="section-wip">
            <SectionHeading title="Work in Progress" id="section-wip" />
            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="surface p-5 rounded-xl"
                >
                  <div className="flex items-start justify-between gap-x-4 mb-1.5">
                    <h3 className="text-base font-semibold leading-snug flex-1 min-w-0">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-wider text-accent bg-accent/10 dark:bg-accent/15 rounded-full px-2.5 py-1 flex-shrink-0">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm text-foreground-tertiary leading-relaxed mb-2">
                    {highlightName(project.authors.join(", "))}
                  </p>
                  <p className="text-sm text-foreground-secondary leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs text-foreground-quaternary bg-muted px-2 py-0.5 rounded-full"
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
        <section className="mb-16 reveal" aria-labelledby="section-publications">
          <SectionHeading title="Publications" href="/publications" id="section-publications" />

          <div className="space-y-4">
            {selectedPublications.map((pub) => (
              <FadeIn key={pub.id} direction="none" delay={0.02}>
                {/* A div, not a wrapping <a>: the footer carries more than one
                    link, and anchors cannot nest. */}
                <div className="group card-hover surface flex flex-col sm:flex-row gap-6 p-5 rounded-xl hover:border-accent/30">
                  {/* Thumbnail */}
                  <a
                    href={pub.links.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block w-full sm:w-60 sm:flex-shrink-0 aspect-[16/10] rounded-lg overflow-hidden bg-white ring-1 ring-border"
                  >
                    <Image
                      src={pub.image ?? ''}
                      alt=""
                      fill
                      className="object-cover transition-all duration-300 group-hover:scale-105 group-hover:brightness-[0.97]"
                      sizes="(max-width: 640px) 100vw, 224px"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 py-1.5 text-sm font-medium text-white bg-gradient-to-t from-[#115E59]/90 to-transparent opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Open paper <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>

                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    {/* Venue first: readers in this field scan by venue, so it
                        leads the entry as a label instead of trailing in italics. */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1.5">
                      <span className="font-mono text-sm font-semibold text-accent bg-accent/[0.07] border border-accent/25 rounded px-2 py-0.5 tabular-nums">
                        {pub.shortVenue ?? pub.venue}
                      </span>
                      {!(pub.shortVenue ?? pub.venue).includes(String(pub.year)) && (
                        <span className="font-mono text-sm text-foreground-quaternary tabular-nums">{pub.year}</span>
                      )}
                      {pub.status && (
                        <span className="font-mono uppercase tracking-wider text-xs text-accent">
                          {pub.status}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-semibold leading-snug mb-1">
                      <a
                        href={pub.links.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group-hover:text-accent transition-colors duration-150"
                      >
                        {pub.title}
                      </a>
                    </h3>
                    <p className="text-sm text-foreground-tertiary leading-relaxed mb-2">
                      {highlightName(pub.authors.join(', '))}
                    </p>
                    <p className="text-sm text-foreground-secondary leading-relaxed mb-3">
                      {pub.summary ?? pub.abstract}
                    </p>
                    <div className="flex flex-wrap gap-x-3 text-sm font-mono">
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
                    {pub.press && pub.press.length > 0 && (
                      <Link
                        href={`/publications/${pub.id}#press`}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-sm text-foreground-tertiary hover:text-accent transition-colors duration-150"
                      >
                        <Newspaper className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        In the news · {pub.press.length} outlets
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                    {pub.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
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
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── divider ── */}
        <hr className="border-border mb-16" />

        {/* ═══════════════════════════════════════
            RECENT POSTS
            ═══════════════════════════════════════ */}
        <FadeIn direction="none" delay={0.09}>
          <section className="mb-16 reveal" aria-labelledby="section-posts">
            <SectionHeading title="Recent Posts" href="/blog" id="section-posts" />
            <div className="divide-y divide-border">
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
                            <span className="font-mono text-xs uppercase tracking-wider text-accent">
                              Substack
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-base font-semibold leading-snug group-hover:text-accent transition-colors duration-150">
                        {post.title}
                      </h3>
                      {post.description && (
                        <p className="text-sm text-foreground-tertiary leading-relaxed mt-1">
                          {post.description}
                        </p>
                      )}
                    </>
                  );
                  const cls =
                    "group block -mx-3 px-3 py-4 rounded-lg hover:bg-accent-subtle transition-colors duration-150";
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
          <section className="mb-16 reveal" aria-labelledby="section-collaborate">
            <h2 id="section-collaborate" className="section-heading text-2xl font-bold tracking-tight mb-5">
              Let&apos;s Collaborate
            </h2>
            <p className="text-base text-foreground-secondary leading-relaxed mb-5 max-w-xl">
              I welcome research collaborations and enjoy mentoring students finding their path. If something here resonated, I&apos;d love to connect.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-base font-medium shadow-sm hover:opacity-90 transition-opacity duration-150"
            >
              Get in touch <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-0.5" />
            </a>
          </section>
        </FadeIn>

      </div>
    </div>
  );
}
