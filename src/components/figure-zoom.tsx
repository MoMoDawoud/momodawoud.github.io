"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

/* Paper figure that opens full-screen on click, so small labels are readable. */
export function FigureZoom({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full rounded-xl border border-border overflow-hidden bg-white p-3 mb-8 cursor-zoom-in"
        aria-label="Enlarge figure"
      >
        <Image src={src} alt={alt} width={1600} height={900} className="w-full h-auto" sizes="(max-width: 896px) 100vw, 896px" />
        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#115E59] text-white text-xs font-medium px-2 py-1 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
          <Maximize2 className="w-3.5 h-3.5" /> Click to enlarge
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10 cursor-zoom-out anim-fade-in"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 rounded-full bg-white/90 text-black p-2 hover:bg-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- full-size view of an exported static image */}
          <img src={src} alt={alt} className="max-w-full max-h-full rounded-lg bg-white p-2 shadow-2xl" />
        </div>
      )}
    </>
  );
}
