"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { glass, type Locale, type Project } from "@/data/projects";

export function ImageComparison({ lang, project }: { lang: Locale; project: Project }) {
  const zh = lang === "zh";
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const [spacer, setSpacer] = useState(0);
  const expanded = spacer > 0;
  const [initial, setInitial] = useState(50);
  useEffect(() => {
    if (expanded && !dialog.current?.open) dialog.current?.showModal();
    if (!expanded && restoreFocus.current) {
      expandButton.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [expanded]);
  const [hold, setHold] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [step, setStep] = useState(-1);
  const [focus, setFocus] = useState([50, 50]);
  const position = useRef(50);
  const slider = useRef<HTMLInputElement>(null);
  const figure = useRef<HTMLElement>(null);
  if (!project.comparison) return null;
  const demo = project.slug === glass.slug;
  const { beforeSrc, stages = [] } = project.comparison;
  const [width, height] = project.size ?? [1440, 1080];
  const before = demo ? (zh ? "模拟原图" : "Simulated before") : (zh ? "原图" : "Original");
  const after = zh ? "调整后" : "After";
  const views = demo
    ? [{ label: zh ? "中间调模拟" : "Simulated midpoint", src: project.coverImage }]
    : stages.map(stage => ({ label: stage.label[lang], src: stage.src }));
  const selected = views[step];
  const valueText = (x: number) => zh ? `${before}显示 ${x}%` : `${before}: ${x}%`;
  const changeSplit = (value: number) => {
    position.current = value;
    figure.current?.style.setProperty("--split", value + "%");
    slider.current?.setAttribute("aria-valuetext", valueText(value));
  };
  const reset = () => {
    changeSplit(50);
    setInitial(50);
    if (slider.current) slider.current.value = "50";
    setZoom(1);
    setStep(-1);
    setFocus([50, 50]);
    setHold(false);
  };
  const move = (x: number, y: number) => setFocus([x, y].map(n => Math.max(0, Math.min(100, n))));
  const photo = (src: string, alt = "") => <Image className="comparison-image" src={src} alt={alt}
    width={width} height={height} sizes="100vw" draggable={false}/>;
  const panel = <figure ref={figure} className="comparison" data-hold={hold}
    style={{ "--split": initial + "%", "--zoom": zoom, "--ratio": width / height,
      "--origin": focus.map(n => n + "%").join(" ") } as CSSProperties}>
    <div className="review-bar">
      <div role="group" aria-label={zh ? "对比阶段" : "Comparison stage"}>
        {views.map(({ label }, i) => <button key={i} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>{label}</button>)}
        {views.length > 0 && <button type="button" aria-pressed={step === -1} onClick={() => setStep(-1)}>{after}</button>}
      </div>
      <button type="button" ref={expandButton} onClick={() => {
        if (expanded) dialog.current?.close();
        else { setInitial(position.current); setSpacer(figure.current?.offsetHeight ?? 1); }
      }}>{expanded ? (zh ? "退出全屏" : "Close") : (zh ? "全屏审阅" : "Full screen")}</button>
    </div>
    <div className="comparison-stage">
      {demo && selected && photo(beforeSrc)}
      <div className="comparison-result" style={{ opacity: demo && selected ? 0.5 : 1 }}>
        {photo(selected?.src ?? project.coverImage, project.title[lang])}
      </div>
      <div className="comparison-before" aria-hidden="true">{photo(beforeSrc)}</div>
      <span className="comparison-tag comparison-tag-before" aria-hidden="true">{before}</span>
      <span className="comparison-tag comparison-tag-after" aria-hidden="true">{selected?.label ?? after}</span>
      <div className="comparison-divider" aria-hidden="true"><span>‹ ›</span></div>
      <input ref={slider} type="range" min="0" max="100" defaultValue={initial}
        aria-label={zh ? "拖动对比图像调整前后" : "Compare before and after"}
        aria-valuetext={valueText(initial)} aria-describedby={id}
        onInput={e => changeSplit(e.currentTarget.valueAsNumber)}/>
    </div>
    <div className="review-bar">
      <div role="group" aria-label={zh ? "同步放大" : "Synced zoom"}>
        {[1, 2, 3].map(n => <button key={n} type="button" aria-pressed={zoom === n} onClick={() => setZoom(n)}>{n}×</button>)}
      </div>
      <button className="hold" type="button" aria-pressed={hold}
        onPointerDown={e => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setHold(true);
        }}
        onLostPointerCapture={() => setHold(false)} onPointerUp={() => setHold(false)}
        onPointerCancel={() => setHold(false)} onBlur={() => setHold(false)}
        onKeyDown={e => { if (e.key === " " || e.key === "Enter") setHold(true); }}
        onKeyUp={() => setHold(false)}>
        {zh ? "按住看原图" : "Hold for before"}
      </button>
      <button type="button" onClick={reset}>{zh ? "重置" : "Reset"}</button>
    </div>
    {zoom > 1 && <div className="navigator">
      <button type="button" aria-label={zh ? "选择放大区域，支持方向键" : "Choose the zoom area with arrow keys"}
        onKeyDown={e => {
          const delta = { ArrowLeft: [-10,0], ArrowRight: [10,0], ArrowUp: [0,-10], ArrowDown: [0,10] }[e.key];
          if (delta) { e.preventDefault(); move(focus[0] + delta[0], focus[1] + delta[1]); }
        }}
        onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const rect = e.currentTarget.getBoundingClientRect();
          move(100 * (e.clientX - rect.left) / rect.width, 100 * (e.clientY - rect.top) / rect.height);
        }}
        onClick={e => {
          if (!e.detail) return;
          const rect = e.currentTarget.getBoundingClientRect();
          move(100 * (e.clientX - rect.left) / rect.width, 100 * (e.clientY - rect.top) / rect.height);
        }}>
        <Image src={project.coverImage} width={width} height={height} sizes="128px" alt="" draggable={false}/>
        <span style={{ width: 100 / zoom + "%", height: 100 / zoom + "%",
          left: focus[0] * (1 - 1 / zoom) + "%", top: focus[1] * (1 - 1 / zoom) + "%" }}/>
      </button>
      <p>{zh ? "拖动缩略图上的取景框，查看同一处细节。" : "Move the frame on the thumbnail to inspect a detail."}</p>
    </div>}
    <figcaption id={id}>{demo
      ? (zh ? "AI 生成素材。原图和中间过渡均为模拟效果，非客户案例。" : "AI sample. The before and midpoint views are simulations, not client work.")
      : (zh ? "拖动分割线或使用方向键对比原图与各阶段。" : "Drag the divider or use arrow keys to compare edits.")}</figcaption>
  </figure>;

  return <>
    {expanded ? <div style={{ height: spacer }}/> : panel}
    <dialog ref={dialog} className="review-dialog" aria-label={zh ? "全屏审阅" : "Full screen review"}
      onClose={() => { restoreFocus.current = true; setInitial(position.current); setSpacer(0); setHold(false); }}>
      {expanded && panel}
    </dialog>
  </>;
}
