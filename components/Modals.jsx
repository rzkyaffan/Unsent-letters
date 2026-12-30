"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { moods, pinSvg, cityName, textOf } from "@/lib/data";
import Logo from "./Logo";
import Select from "./Select";
import CityInput from "./CityInput";
import { CloseIcon } from "./Icons";

const Pin = ({ mood }) => <span className="inline-block shrink-0 scale-75" dangerouslySetInnerHTML={{ __html: pinSvg(moods[mood]) }} />;
const useEsc = (fn) => useEffect(() => {
  const esc = (e) => e.key === "Escape" && fn();
  addEventListener("keydown", esc);
  return () => removeEventListener("keydown", esc);
}, [fn]);

const LOCALES = { id: "id-ID", en: "en-GB", jp: "ja-JP", es: "es-ES" };
const formatDate = (value, lang) => new Date(value).toLocaleDateString(LOCALES[lang], { day: "numeric", month: "short", year: "numeric" });
const fallback = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/default-letter.svg"; };
const ruled = { backgroundImage: "repeating-linear-gradient(transparent 0 27px,#e0e7ff 27px 28px)" };

export function Sheet({ onClose, t, children }) {
  useEsc(onClose);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 flex items-end justify-center bg-indigo-950/60 backdrop-blur-sm md:items-center md:p-8">
      <motion.div role="dialog" aria-modal="true" initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onClick={(e) => e.stopPropagation()} className="relative max-h-[90dvh] w-full max-w-none overflow-y-auto rounded-t-[2rem] md:max-w-4xl md:rounded-[2rem] bg-white text-slate-800 shadow-2xl">
        <button onClick={onClose} aria-label={t.close} className="absolute right-4 top-4 z-10 h-9 w-9 rounded-full bg-indigo-50 text-indigo-700"><CloseIcon /></button>
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Letter({ list, index, t, lang, onStep, onClose, onRead, reading }) {
  const d = list[index];
  const [raw, setRaw] = useState(false);
  const [long, setLong] = useState(false);
  const body = useRef(null);
  // Saat pop up baca terbuka, Esc hanya menutup pop up itu, bukan kartunya
  useEsc(reading ? () => {} : onClose);
  // Tombol "baca selengkapnya" hanya muncul kalau teksnya terpotong
  useLayoutEffect(() => {
    const el = body.current;
    setLong(el.scrollHeight > el.clientHeight + 1);
  }, [d.id, raw, lang]);
  const arrow = "h-8 w-10 rounded-full bg-white/15 text-xl leading-none hover:bg-white/30";
  return (
    <motion.article key={d.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[1.75rem] bg-gradient-to-br from-indigo-500 to-indigo-900 p-2 text-white shadow-2xl ring-1 ring-white/30">
      <header className="flex items-center gap-1 px-1 pb-1">
        <Pin mood={d.mood} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-extrabold leading-tight">{cityName(d.city, lang)}</h2>
          <p className="text-xs text-indigo-100">{t[d.mood]}</p>
        </div>
        <button onClick={onClose} aria-label={t.close} className="h-8 w-8 rounded-full bg-white text-indigo-700"><CloseIcon size={12} /></button>
      </header>
      <div className="rounded-3xl bg-white p-3 text-slate-800">
        <div className="h-28 overflow-hidden rounded-2xl bg-indigo-100">
          <img src={d.photo} alt="" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/default-letter.svg"; }} />
        </div>
        <p ref={body} className="mt-2 line-clamp-3 whitespace-pre-wrap break-words text-sm leading-7" style={ruled}>{raw ? d.text : textOf(d, lang)}</p>
        {long && <button onClick={() => onRead(d)} className="mt-1 text-xs font-semibold text-indigo-600 hover:underline">{t.more}</button>}
        <div className="mt-2 flex items-center justify-between gap-2 text-xs">
  <div className="flex items-center gap-2">
    {d.i18n && d.lang !== lang && (
      <button className="font-semibold text-indigo-600" onClick={() => setRaw(!raw)}>
        {raw ? t.translated : t.original}
      </button>
    )}
    {d.created_at && <span className="text-[11px] text-slate-400">{formatDate(d.created_at, lang)}</span>}
  </div>
  <span className="truncate font-bold italic text-slate-600">{d.sender || t.anon}</span>
</div>
      </div>
      {list.length > 1 && <div className="flex items-center justify-between px-1 pt-2 text-sm font-bold">
        <button aria-label="‹" className={arrow} onClick={() => onStep(-1)}>‹</button>
        <span>{index + 1} / {list.length}</span>
        <button aria-label="›" className={arrow} onClick={() => onStep(1)}>›</button>
      </div>}
    </motion.article>
  );
}

export function About({ t, onWrite }) {
  return (
    <div className="grid md:grid-cols-[2fr_3fr]">
      <div className="flex flex-col justify-between gap-8 bg-gradient-to-br from-indigo-500 to-indigo-900 p-8 text-white">
        <Logo />
        <p className="text-3xl font-extrabold leading-snug">{t.quote}</p>
      </div>
      <div className="p-8 md:pt-16">
        <p className="leading-relaxed text-slate-600">{t.aboutText}</p>
        <ul className="my-6">
          {[["love", t.how1], ["memories", t.how2], ["gratitude", t.how3]].map(([m, x]) => <li key={m} className="flex items-center gap-4 border-b border-dashed border-indigo-200 py-3 text-sm font-semibold"><Pin mood={m} />{x}</li>)}
        </ul>
        <button onClick={onWrite} className="block w-full rounded-full bg-indigo-600 py-3 text-center font-semibold text-white">{t.write}</button>
      </div>
    </div>
  );
}

export function ReadLetter({ letter: d, t, lang }) {
  const [raw, setRaw] = useState(false);
  return (
    <div className="grid md:grid-cols-[2fr_3fr]">
      <div className="flex min-w-0 flex-col gap-6 bg-gradient-to-br from-indigo-500 to-indigo-900 p-8 text-white">
        <Logo />
        <img src={d.photo} alt="" className="h-48 w-full rounded-3xl bg-indigo-100 object-cover md:h-64" onError={fallback} />
        <div className="flex items-center gap-3">
          <Pin mood={d.mood} />
          <div className="min-w-0">
            <h2 className="break-words text-3xl font-extrabold leading-tight">{cityName(d.city, lang)}</h2>
            <p className="text-sm text-indigo-100">{t[d.mood]}</p>
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-col p-8 md:pt-16">
        <p className="whitespace-pre-wrap break-words leading-7 text-slate-700" style={ruled}>{raw ? d.text : textOf(d, lang)}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-8 text-sm">
          <div>
            {d.i18n && d.lang !== lang && <button className="mb-1 block font-semibold text-indigo-600" onClick={() => setRaw(!raw)}>{raw ? t.translated : t.original}</button>}
            {d.created_at && <time dateTime={d.created_at} className="text-slate-400">{formatDate(d.created_at, lang)}</time>}
          </div>
          <span className="min-w-0 break-words text-right font-bold italic text-slate-600">{d.sender || t.anon}</span>
        </div>
      </div>
    </div>
  );
}

export function Explore({ list, t, lang, onOpen }) {
  return (
    <div className="p-5 md:p-8">
      <h2 className="mb-5 pr-12 text-2xl font-extrabold">{t.latest}</h2>
      {list.length === 0 && <p className="text-sm text-slate-500">{t.notFound}</p>}
      <ul className="grid gap-3 md:grid-cols-2">
        {list.map((l) => (
          <li key={l.id} className="min-w-0">
            <button onClick={() => onOpen(l)} className="flex h-full w-full gap-3 rounded-2xl border border-indigo-100 p-2.5 text-left transition hover:border-indigo-400 hover:bg-indigo-50/50">
              <img src={l.photo} alt="" className="h-28 w-24 shrink-0 rounded-xl bg-indigo-100 object-cover" onError={fallback} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-1">
                  <Pin mood={l.mood} />
                  <span className="min-w-0">
                    <span className="block truncate font-extrabold leading-tight">{cityName(l.city, lang)}</span>
                    <span className="block text-xs text-slate-500">{t[l.mood]}</span>
                  </span>
                </span>
                <span className="mt-1.5 line-clamp-2 break-words text-sm text-slate-600">{textOf(l, lang)}</span>
                <span className="mt-auto flex items-center justify-between gap-2 pt-2 text-[11px]">
                  <span className="shrink-0 text-slate-400">{l.created_at && formatDate(l.created_at, lang)}</span>
                  <span className="truncate font-bold italic text-slate-600">{l.sender || t.anon}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WriteForm({ t, lang, onSave }) {
  const [f, setF] = useState({ text: "", sender: "", city: "", mood: "love", lat: "", lng: "", photo: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const upload = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) return setError("tooBig");
    const r = new FileReader();
    r.onload = () => { setF((p) => ({ ...p, photo: r.result })); setError(""); };
    r.readAsDataURL(file);
  };
  const submit = (e) => {
    e.preventDefault();
    const lat = Number(f.lat), lng = Number(f.lng);
    if (!f.text.trim() || !f.city.trim() || f.lat === "" || f.lng === "" || !(Math.abs(lat) <= 90) || !(Math.abs(lng) <= 180)) return setError("required");
    onSave({ ...f, id: Date.now(), lang, lat, lng, city: f.city.trim(), text: f.text.trim(), photo: f.photo || "/default-letter.svg" });
  };
  const line = "w-full border-b-2 border-indigo-100 bg-transparent py-2 text-sm outline-none focus:border-indigo-600";
  return (
    <form onSubmit={submit} noValidate className="grid w-full grid-cols-1 gap-6 px-4 py-6 md:grid-cols-2 md:p-8">
      <div className="flex min-w-0 flex-col">
        <h2 className="mb-4 text-2xl font-extrabold">{t.write}</h2>
        <textarea rows={7} maxLength={1000} placeholder={t.message} aria-label={t.message} value={f.text} onChange={set("text")} className="w-full flex-1 resize-none rounded-2xl border-2 border-indigo-100 bg-white px-5 py-2 leading-8 outline-none focus:ring-2 focus:ring-indigo-400" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 31px,#e0e7ff 31px 32px)", backgroundAttachment: "local", backgroundPositionY: 8 }} />
        <input className={`${line} mt-3`} placeholder={t.name} aria-label={t.name} value={f.sender} onChange={set("sender")} />
      </div>
      <div className="space-y-3 md:pt-12">
        <CityInput value={f.city} lang={lang} placeholder={t.where} className={line}
          onText={(city) => setF((p) => ({ ...p, city, lat: "", lng: "" }))}
          onPick={(c) => setF((p) => ({ ...p, city: c.city, lat: c.lat, lng: c.lng }))} />
        <div className="grid grid-cols-2 gap-3">
          {["lat", "lng"].map((k) => <input key={k} className={line} inputMode="text" placeholder={t[k]} aria-label={t[k]} value={f[k]} onChange={set(k)} />)}
        </div>
        <Select label={t.mood} value={f.mood} onChange={(mood) => setF((p) => ({ ...p, mood }))} className="rounded-2xl bg-indigo-50" options={Object.entries(moods).map(([m, color]) => ({ value: m, label: t[m], color }))} />
        <label className="relative flex h-32 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-indigo-200 text-center text-sm font-semibold text-indigo-600 focus-within:border-indigo-600 hover:bg-indigo-50">
          {f.photo ? <img src={f.photo} alt="" className="h-full w-full object-cover" /> : <span>＋ {t.choose}<small className="block font-normal text-slate-400">{t.photo}</small></span>}
          <input type="file" accept="image/*" onChange={upload} className="sr-only" />
        </label>
        {f.photo && <button type="button" className="text-xs text-rose-600" onClick={() => setF((p) => ({ ...p, photo: "" }))}>{t.remove}</button>}
        {error && <p role="alert" className="text-sm text-rose-600">{t[error]}</p>}
        <button className="w-full rounded-full bg-indigo-600 py-3 font-semibold text-white">{t.send}</button>
      </div>
    </form>
  );
}
