"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Globe from "react-globe.gl";
import { moods, pinSvg } from "@/lib/data";

const TEXTURE = "https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg";

export default function GlobeView({ pins, focus, onSelect, popup, onReady }) {
  const box = useRef(null), globe = useRef(null), card = useRef(null), select = useRef(onSelect);
  const [size, setSize] = useState(0);
  const [ready, setReady] = useState(false);
  select.current = onSelect;

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize(e.contentRect.width));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const c = globe.current.controls();
    c.autoRotate = !focus && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    c.autoRotateSpeed = 0.5; c.minDistance = 125; c.maxDistance = 420;
    if (!focus) {
      if (globe.current.pointOfView().altitude < 1.6) globe.current.pointOfView({ altitude: 1.7 }, 800);
      return;
    }
    // Kalau ada pin kota lain di dekatnya, zoom lebih dekat supaya terpisah
    const crowded = pins.some((p) => { const d = Math.hypot(p.lat - focus.lat, p.lng - focus.lng); return d > 0.1 && d < 3; });
    globe.current.pointOfView({ lat: focus.lat, lng: focus.lng, altitude: crowded ? 0.3 : 1.7 }, 1200);
    if (innerWidth < 768) scrollTo({ top: 0, behavior: "smooth" });
  }, [focus, ready]);

  // Beri tahu halaman setelah tekstur bumi selesai diunduh
  useEffect(() => {
    if (!ready) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = img.onerror = () => onReady?.();
    img.src = TEXTURE;
  }, [ready]);

  // Popup mengikuti posisi pin di layar
  useEffect(() => {
    if (!ready || !focus) return;
    let frame;
    const rad = Math.PI / 180;
    const follow = () => {
      const el = card.current;
      if (el) {
        const v = globe.current.pointOfView();
        const facing = Math.sin(v.lat * rad) * Math.sin(focus.lat * rad) + Math.cos(v.lat * rad) * Math.cos(focus.lat * rad) * Math.cos((v.lng - focus.lng) * rad);
        const p = globe.current.getScreenCoords(focus.lat, focus.lng, 0.04);
        const r = box.current.getBoundingClientRect();
        const clamp = (n, max, min = 8) => Math.max(min, Math.min(n, max - 8));
        el.style.left = `${clamp(r.left + p.x - el.offsetWidth / 2, innerWidth - el.offsetWidth)}px`;
        const above = r.top + p.y - el.offsetHeight - 44;
        el.style.top = `${clamp(above < 8 ? r.top + p.y + 16 : above, innerHeight - el.offsetHeight, innerWidth < 768 ? 76 : 8)}px`;
        el.style.visibility = facing > 0.4 ? "visible" : "hidden";
      }
      frame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, [focus, ready]);

  const pin = (d) => {
    const el = document.createElement("button");
    el.setAttribute("aria-label", `${d.city} (${d.count})`);
    el.style.cssText = "pointer-events:auto;cursor:pointer;margin-top:-17px;line-height:0;filter:drop-shadow(0 4px 4px #0006)";
    el.innerHTML = pinSvg(moods[d.mood], d.count > 1 ? d.count : "");
    el.onclick = () => select.current(d);
    return el;
  };

  return (
    <div ref={box} className="aspect-square w-full cursor-grab [clip-path:circle(50%)]">
      {size > 0 && <Globe ref={globe} width={size} height={size} backgroundColor="rgba(0,0,0,0)"
        globeImageUrl={TEXTURE}
        atmosphereColor="#c7d2fe" atmosphereAltitude={0.12}
        htmlElementsData={pins} htmlElement={pin} htmlAltitude={0.04}
        onGlobeReady={() => { globe.current.pointOfView({ lat: 0, lng: 110, altitude: 1.7 }); setReady(true); }} />}
      {popup && createPortal(<div ref={card} style={{ visibility: "hidden" }} className="fixed z-40 w-[300px] max-w-[calc(100vw-16px)]">{popup}</div>, document.body)}
    </div>
  );
}
