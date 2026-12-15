"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Options = {
  count: number;
  start: number;
  /** ms between automatic steps once the carousel is on screen; stops for good after the first interaction */
  autoplay?: number;
};

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Signed distance from the current position to item i, wrapped to [-n/2, n/2). */
export const wrapDist = (i: number, pos: number, n: number) => mod(i - pos + n / 2, n) - n / 2;

/** Piecewise-linear lookup through [x, y] knots (x ascending). */
export const knots = (k: [number, number][], x: number) => {
  if (x <= k[0][0]) return k[0][1];
  for (let j = 1; j < k.length; j++) {
    if (x <= k[j][0]) {
      const [x0, y0] = k[j - 1], [x1, y1] = k[j];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return k[k.length - 1][1];
};

/**
 * A looping carousel with a continuous position: drag or flick with mouse/touch,
 * scroll with a horizontal wheel or trackpad, click to jump. Positions are in
 * items; the CSS variable --u on the track gives the pixel width of one item.
 */
export function useCarousel({ count, start, autoplay }: Options) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(start);
  const st = useRef({
    pos: start, target: start, raf: 0, touched: false, hover: false, visible: false, moved: false,
    reduce: false, wheelTimer: 0 as number | ReturnType<typeof setTimeout>, wheelDir: 0,
  });

  const tick = useCallback(() => {
    const s = st.current;
    const d = s.target - s.pos;
    if (Math.abs(d) < 0.001 || s.reduce) {
      s.pos = s.target; s.raf = 0; setPos(s.pos); return;
    }
    s.pos += d * 0.12;
    setPos(s.pos);
    s.raf = requestAnimationFrame(tick);
  }, []);
  const kick = useCallback(() => { if (!st.current.raf) st.current.raf = requestAnimationFrame(tick); }, [tick]);

  const goTo = useCallback((i: number) => {
    const s = st.current;
    s.target = Math.round(s.target) + wrapDist(i, Math.round(s.target), count);
    kick();
  }, [count, kick]);
  const step = useCallback((dir: number) => { st.current.target = Math.round(st.current.target) + dir; kick(); }, [kick]);
  const touch = () => { st.current.touched = true; };

  useEffect(() => {
    const el = trackRef.current!;
    const s = st.current;
    s.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const unit = () => parseFloat(getComputedStyle(el).getPropertyValue("--u")) || 300;

    // drag and flick
    let drag: { x: number; y: number; p0: number; lastX: number; lastT: number; v: number; axis: "" | "x" | "y"; id: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, p0: s.pos, lastX: e.clientX, lastT: e.timeStamp, v: 0, axis: "", id: e.pointerId };
      s.moved = false;
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.axis && Math.hypot(dx, dy) > 6) drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (drag.axis !== "x") return;
      s.moved = true; touch(); el.dataset.dragging = "";
      const dt = Math.max(1, e.timeStamp - drag.lastT);
      drag.v = 0.8 * ((e.clientX - drag.lastX) / dt) + 0.2 * drag.v;
      drag.lastX = e.clientX; drag.lastT = e.timeStamp;
      s.pos = s.target = drag.p0 - dx / unit();
      setPos(s.pos);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      delete el.dataset.dragging;
      if (drag?.axis === "x") {
        const fling = Math.max(-2, Math.min(2, (-drag.v * 180) / unit()));
        s.target = Math.round(s.pos + fling);
        kick();
      }
      drag = null;
    };
    // a drag shouldn't also count as a click on the item under the pointer
    const click = (e: MouseEvent) => { if (s.moved) { e.preventDefault(); e.stopPropagation(); s.moved = false; } };
    const noImgDrag = (e: DragEvent) => e.preventDefault();

    // horizontal wheel / trackpad: follow the wheel, then settle on the nearest item
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) return;
      e.preventDefault(); touch();
      const dx = e.deltaMode === 1 ? e.deltaX * 40 : e.deltaX;
      s.target += dx / unit();
      s.wheelDir = Math.sign(dx);
      kick();
      clearTimeout(s.wheelTimer);
      s.wheelTimer = setTimeout(() => { s.target = Math.round(s.target + s.wheelDir * 0.35); kick(); }, 140);
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", noImgDrag);
    el.addEventListener("wheel", wheel, { passive: false });
    const enter = () => { s.hover = true; }, leave = () => { s.hover = false; };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);

    // autoplay: starts with a small move as soon as it comes on screen, so it reads as movable
    let timer: ReturnType<typeof setInterval> | undefined, first: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([en]) => {
      s.visible = en.isIntersecting;
      clearInterval(timer); clearTimeout(first);
      if (!autoplay || s.reduce || !s.visible || s.touched) return;
      const go = () => { if (!s.touched && !s.hover && s.visible && document.visibilityState === "visible") step(1); };
      first = setTimeout(go, 700);
      timer = setInterval(go, autoplay);
    }, { threshold: 0.5 });
    io.observe(el);

    return () => {
      io.disconnect(); clearInterval(timer); clearTimeout(first); clearTimeout(s.wheelTimer);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", noImgDrag);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      up();
      cancelAnimationFrame(s.raf); s.raf = 0;
    };
  }, [autoplay, kick, step]);

  const active = mod(Math.round(pos), count);
  return {
    trackRef, pos, active,
    goTo: (i: number) => { touch(); goTo(i); },
    step: (d: number) => { touch(); step(d); },
  };
}
