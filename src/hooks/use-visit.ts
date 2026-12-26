"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Selection for a scene you can move into and back out of. Handles focus,
 * scroll position and Escape. Attach `headingRef` to a focusable heading.
 */
export function useVisit<Id extends string>() {
  const [selectedId, setSelectedId] = useState<Id | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const visit = useCallback((id: Id | null) => {
    setSelectedId(id);
    // On stacked layouts the list sits below the scene: bring the scene back
    if (window.scrollY > 0) window.scrollTo({ top: 0 });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) visit(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId, visit]);

  return { selectedId, visit, headingRef };
}
