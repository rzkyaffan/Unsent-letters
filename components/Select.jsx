"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Select({ label, value, options, onChange, className = "" }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const now = options.find((o) => o.value === value) || options[0];
  useEffect(() => {
    const out = (e) => !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, []);
  const dot = (c) => <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c || "conic-gradient(#ff5d8f,#ffb020,#10b981,#8b5cf6,#ff5d8f)" }} />;
  return (
    <div ref={box} className={`relative text-sm text-slate-800 ${className}`} onKeyDown={(e) => { if (open && e.key === "Escape") { e.stopPropagation(); setOpen(false); } }}>
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 px-4 py-3 font-semibold">
        {dot(now.color)}<span className="flex-1 text-left">{now.label}</span><span className={`text-indigo-400 transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      <AnimatePresence>
        {open && <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-0 top-full z-50 mt-2 min-w-44 rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-indigo-100">
          {options.map((o) => <li key={o.value}><button type="button" aria-pressed={o.value === value} onClick={() => { onChange(o.value); setOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-indigo-50 ${o.value === value ? "bg-indigo-50 font-bold" : ""}`}>{dot(o.color)}{o.label}</button></li>)}
        </motion.ul>}
      </AnimatePresence>
    </div>
  );
}
