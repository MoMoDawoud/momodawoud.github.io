import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-sm text-accent tracking-wide mb-3">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Page not found</h1>
        <div className="w-8 h-0.5 bg-accent rounded-full mb-6" />
        <p className="text-base text-foreground-secondary leading-relaxed max-w-[60ch] mb-8">
          The page you were looking for doesn’t exist or has moved. Try one of these instead:
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-base">
          <Link href="/" className="gradient-link">Home</Link>
          <Link href="/publications" className="gradient-link">Publications</Link>
          <Link href="/talks" className="gradient-link">Talks</Link>
          <Link href="/blog" className="gradient-link">Blog</Link>
        </div>
      </div>
    </div>
  );
}
