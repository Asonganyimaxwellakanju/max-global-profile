"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

interface ChapterNavProps {
  chapters: Array<{ id: string; title: string; shortTitle: string }>;
}

/** Sticky chapter links. Each bar fills as its chapter is read. */
export function ChapterNav({ chapters }: ChapterNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const barsRef = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.5;
      let current: string | null = null;
      for (const { id } of chapters) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (!rect) continue;
        const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
        barsRef.current.get(id)?.style.setProperty("transform", `scaleX(${progress})`);
        if (progress > 0) current = id;
      }
      setActiveId(current);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters]);

  const backToTop = () => {
    window.scrollTo({ top: 0 });
    document.querySelector<HTMLElement>("#opening h1")?.focus({ preventScroll: true });
  };

  return (
    <nav aria-label="Chapters" className="sticky top-18 z-30 border-y border-line bg-ink">
      <div className="shell flex items-stretch gap-3">
        <ol className="flex flex-1 gap-1.5 md:gap-3">
          {chapters.map(({ id, title, shortTitle }, index) => {
            const active = id === activeId;
            return (
              <li key={id} className="flex-1">
                <a
                  href={`#${id}`}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Chapter ${index + 1}: ${title}`}
                  className={cn(
                    "relative flex h-12 items-center text-sm transition-colors max-md:justify-center",
                    active ? "text-gold-light" : "text-ash hover:text-bone",
                  )}
                >
                  <span className="font-mono md:hidden">{index + 1}</span>
                  <span className="hidden md:inline">{shortTitle}</span>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-bone/15">
                    <span
                      ref={(element) => {
                        const bars = barsRef.current;
                        if (element) bars.set(id, element);
                        return () => void bars.delete(id);
                      }}
                      className="block size-full origin-left bg-gold"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={backToTop}
          aria-label="Back to top"
          title="Back to top"
          className="-mr-3 grid size-12 place-items-center text-bone/75 transition-colors hover:text-gold-light focus-visible:-outline-offset-4"
        >
          <ArrowUp aria-hidden className="size-5" />
        </button>
      </div>
    </nav>
  );
}
