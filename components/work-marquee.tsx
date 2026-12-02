"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function WorkMarquee({ children, lang }: { children: ReactNode; lang: "zh" | "en" }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    return () => { media.removeEventListener("change", update); observer.disconnect(); };
  }, []);

  const playing = !paused && !reduced && visible;
  useEffect(() => {
    const element = viewport.current;
    if (!playing || !element) return;
    let frame = 0;
    let previous = 0;
    let position = element.scrollLeft;
    const tick = (time: number) => {
      if (previous && !element.matches(":hover") && !root.current?.contains(document.activeElement) && !document.hidden) {
        position += Math.min(time - previous, 50) * .025;
        if (position >= element.scrollWidth - element.clientWidth) position = 0;
        element.scrollLeft = position;
      } else {
        position = element.scrollLeft;
      }
      previous = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  return <div ref={root} className="work-marquee" data-playing={playing}>
    <div className="marquee-controls">
      <button type="button" onClick={() => setPaused((value) => !value)} disabled={reduced} aria-pressed={paused}>
        {reduced ? (lang === "zh" ? "已减少动态效果" : "Reduced motion") : paused ? (lang === "zh" ? "播放作品滚动" : "Play scrolling") : (lang === "zh" ? "暂停作品滚动" : "Pause scrolling")}
      </button>
    </div>
    <div className="marquee-viewport" ref={viewport} onTouchStart={() => setPaused(true)} onWheel={() => setPaused(true)}>
        <div className="marquee-group">{children}</div>
    </div>
  </div>;
}
