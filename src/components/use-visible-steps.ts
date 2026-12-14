"use client";
import { useEffect, type RefObject } from "react";

export function useVisibleSteps(
  stage: RefObject<HTMLElement | null>,
  active: number,
  count: number,
  select: (index: number) => void,
) {
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !motion.matches) {
        timer = window.setTimeout(() => select((active + 1) % count), 4200);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { rootMargin: "-15% 0px -36% 0px" });
    observer.observe(node);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [stage, active, count, select]);
}
