"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { featured, work, type Locale } from "@/data/projects";
import { ui } from "@/lib/i18n";
import { ProjectCard } from "./project-card";

const sequence = [...work.filter(item => item !== featured), featured];

export function WorkMarquee({ lang }: { lang: Locale }) {
  const [paused, setPaused] = useState(false);
  const [loop, setLoop] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; left: number; moved: boolean } | null>(null);
  const zh = lang === "zh";

  useEffect(() => {
    const desktop = matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setLoop(desktop.matches);
    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = viewport.current;
    const group = el?.firstElementChild;
    if (!el || !group || !loop || paused) return;
    let width = group.getBoundingClientRect().width;
    let x = el.scrollLeft;
    let frame = 0;
    let last = 0;
    let visible = false;
    let speed = 0;
    const tick = (time: number) => {
      const elapsed = Math.min(time - (last || time), 50);
      last = time;
      speed += (0.028 - speed) * Math.min(1, elapsed / 180);
      x = (x + speed * elapsed) % width;
      el.scrollLeft = x;
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = speed = 0;
      x = el.scrollLeft;
      if (visible && !document.hidden && !el.matches(":hover, :focus-within")) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => { width = group.getBoundingClientRect().width; });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    resize.observe(group);
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    el.addEventListener("pointerenter", sync);
    el.addEventListener("pointerleave", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointerenter", sync);
      el.removeEventListener("pointerleave", sync);
    };
  }, [loop, paused]);

  return <section className="section shell archive">
    <div className="sectionhead">
      <h2>{ui[lang].work}</h2>
      <div className="archive-links">
        {loop && <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? (zh ? "播放作品滚动" : "Play scrolling") : (zh ? "暂停作品滚动" : "Pause scrolling")}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="currentColor">
            <path d={paused ? "M4 2L16 9L4 16Z" : "M4 3h3v12H4zM11 3h3v12h-3z"}/>
          </svg>
        </button>}
        <Link className="text-link" href={`/${lang}/portfolio`}>{ui[lang].viewAll}</Link>
      </div>
    </div>
    <div className="marquee-viewport" ref={viewport}
      onFocus={e => { if (e.target.matches(":focus-visible")) setPaused(true); }}
      onWheel={e => { if (e.deltaX || e.shiftKey) setPaused(true); }}
      onPointerDown={e => {
        drag.current = null;
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        drag.current = { start: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
      }}
      onPointerMove={e => {
        const d = drag.current;
        if (!d || !(e.buttons & 1)) return;
        const delta = d.start - e.clientX;
        if (!d.moved && Math.abs(delta) < 6) return;
        if (!d.moved) {
          e.currentTarget.setPointerCapture(e.pointerId);
          d.moved = true;
          setPaused(true);
        }
        const width = e.currentTarget.firstElementChild!.getBoundingClientRect().width;
        const left = d.left + delta;
        e.currentTarget.scrollLeft = loop ? (left % width + width) % width : left;
      }}
      onPointerCancel={() => { drag.current = null; }}
      onClickCapture={e => {
        if (e.detail && drag.current?.moved) { e.preventDefault(); e.stopPropagation(); }
        drag.current = null;
      }}>
      {(loop ? [0, 1, 2] : [0]).map(index => <div className="marquee-group" key={index} aria-hidden={index !== 0}>
        {sequence.map(project => <ProjectCard key={project.slug} project={project} lang={lang} duplicate={index !== 0}/>)}
      </div>)}
    </div>
  </section>;
}
