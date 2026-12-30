"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { dict, moods, cityName } from "@/lib/data";
import { supabase } from "@/lib/supabase";
import Skeleton from "@/components/Skeleton";
import Logo from "@/components/Logo";
import Clouds from "@/components/Clouds";
import CityInput, { findCities } from "@/components/CityInput";
import { SearchIcon, CloseIcon } from "@/components/Icons";
import Select from "@/components/Select";
import { Sheet, Letter, WriteForm, About, Explore, ReadLetter } from "@/components/Modals";
import ResultPopup from "@/components/ResultPopup";

const GlobeView = dynamic(() => import("@/components/Globe"), { ssr: false, loading: () => <div className="aspect-square" /> });
const norm = (s) => s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function Home() {
  const [lang, setLang] = useState("en");
  const [letters, setLetters] = useState([]);
  const [query, setQuery] = useState("");
  const [mood, setMood] = useState("");
  const [focus, setFocus] = useState(null);
  const [modal, setModal] = useState(null);
  const [miss, setMiss] = useState(false);
  const [menu, setMenu] = useState(false);
  const [view, setView] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const t = dict[lang];
  const [scrolled, setScrolled] = useState(false);
  const [result, setResult] = useState(null);
  const sending = useRef(false);

  // Navbar mobile diberi latar setelah halaman digulir
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Jangan tertahan di skeleton kalau globe gagal dimuat
  useEffect(() => { const wait = setTimeout(() => setLoaded(true), 10000); return () => clearTimeout(wait); }, []);
  useEffect(() => { if (navigator.language.toLowerCase().startsWith("id")) setLang("id"); }, []);
  useEffect(() => { document.documentElement.lang = lang === "jp" ? "ja" : lang; }, [lang]);

  // Ambil semua surat dari Supabase saat halaman pertama kali dibuka
  useEffect(() => {
    const fetchLetters = async () => {
      const { data, error } = await supabase
        .from("letters")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("Gagal ambil surat dari Supabase:", error);
        return;
      }
      if (data) setLetters(data);
    };
    fetchLetters();
  }, []);

  const shown = letters.filter((l) => !mood || l.mood === mood).sort((a, b) => b.id - a.id);
  const near = (a, b, d) => Math.abs(a.lat - b.lat) < d && Math.abs(a.lng - b.lng) < d;
  // Satu pin per kota: nama sama dan berdekatan, atau titiknya nyaris sama (beda ejaan/bahasa)
  const sameCity = (a, b) => near(a, b, 0.1) || (near(a, b, 2.5) && norm(a.city) === norm(b.city));
  const groups = [];
  shown.forEach((l) => {
    const g = groups.find((x) => sameCity(x[0], l));
    g ? g.push(l) : groups.push([l]);
  });
  const pins = groups.map((g) => ({ ...g[0], count: g.length }));
  const open = (d, all = shown) => {
    const list = all.filter((l) => sameCity(l, d));
    setView({ list, index: list.findIndex((l) => l.id === d.id) });
    setFocus({ lat: d.lat, lng: d.lng }); setModal(null); setMiss(false);
  };
  const close = () => { setView(null); setFocus(null); };
  const step = (n) => {
    const index = (view.index + n + view.list.length) % view.list.length;
    const d = view.list[index];
    setView({ ...view, index }); setFocus({ lat: d.lat, lng: d.lng });
  };
  // Terbang ke kota mana pun; buka surat kalau ada di sekitarnya
  const visit = (c) => {
    const hit = shown.find((l) => sameCity(l, c));
    if (hit) return open(hit);
    setView(null); setFocus({ lat: c.lat, lng: c.lng }); setMiss(true);
  };
  const search = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const hit = shown.find((l) => [l.city, ...Object.keys(dict).map((k) => cityName(l.city, k))].some((c) => norm(c) === norm(query)));
    if (hit) return open(hit);
    try {
      const [first] = await findCities(query, lang);
      first ? visit(first) : setMiss(true);
    } catch { setMiss(true); }
  };

  // Simpan surat baru ke Supabase lalu tampilkan di globe
  const save = async (d) => {
    if (sending.current) return; // cegah kirim dobel
    sending.current = true;
    setResult(null);
    // Hapus id lokal sementara kalau ada, biar id dibuat otomatis oleh Supabase
    const { id, ...payload } = d;
    const { data, error } = await supabase
      .from("letters")
      .insert([payload])
      .select()
      .single();
    sending.current = false;

    if (error) {
      console.error("Gagal menyimpan surat ke Supabase:", error);
      setResult({ ok: false, d });
      return;
    }

    const saved = data || d;
    const all = [saved, ...letters];
    setLetters(all);
    setMood("");
    open(saved, all);
    // Jeda sebentar supaya kartu baru sempat tampil sebelum pop up
    setTimeout(() => setResult({ ok: true, d: saved }), 400);
  };

  const go = (type) => { close(); setMenu(false); setModal({ type }); };
  const links = ["explore", "about", "write"].map((k) => <button key={k} onClick={() => go(k)} className="py-1 text-left font-medium hover:underline">{t[k]}</button>);
  const langs = <div className="flex w-max rounded-full bg-indigo-950/50 p-1 backdrop-blur">
    {Object.keys(dict).map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={`rounded-full px-2.5 py-1 text-xs font-bold ${lang === l ? "bg-white text-indigo-700" : ""}`}>{l.toUpperCase()}</button>)}
  </div>;
  const bare = "min-w-0 bg-transparent px-3 py-3 text-sm text-slate-800 outline-none focus-visible:underline";

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-clip md:block md:h-dvh md:min-h-[600px] md:overflow-hidden">
      <Clouds />
      {!loaded && <Skeleton />}
      <nav className={`sticky top-0 z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 text-sm transition-colors md:relative md:px-10 md:py-5 ${scrolled || menu ? "max-md:bg-indigo-900/90 max-md:shadow-lg max-md:backdrop-blur" : ""}`}>
        <Logo />
        <div className="hidden gap-6 md:flex">{links}</div>
        <div className="hidden md:block">{langs}</div>
        <button className="text-3xl md:hidden" aria-label={t.menu} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <CloseIcon size={22} /> : "☰"}</button>
        {menu && <div className="absolute inset-x-4 top-full flex flex-col gap-3 rounded-2xl bg-indigo-900/95 p-5 shadow-2xl md:hidden">{links}{langs}</div>}
      </nav>

      <section className="order-2 mx-auto w-full pb-8 max-w-7xl px-5 pt-4 md:px-10 md:pt-[12vh]">
        <div className="relative z-10 md:max-w-[34rem]">
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t.title}</h1>
          <p className="mt-4 w-full leading-relaxed text-indigo-50">{t.sub}</p>
          <p aria-live="polite" className="mt-5 text-sm">{miss ? t.notFound : t.hint}</p>
          <form onSubmit={search} className="mt-7 grid grid-cols-[1fr_auto] items-center rounded-3xl bg-white p-2 shadow-2xl shadow-indigo-950/30 sm:flex sm:rounded-full">
            <CityInput wrap="sm:flex-1" className={bare} lang={lang} placeholder={t.city} value={query}
              onText={(v) => { setQuery(v); setMiss(false); }} onPick={(c) => { setQuery(c.city); visit(c); }} />
            <Select label={t.mood} value={mood} onChange={(v) => { setMood(v); setMiss(false); close(); }} className="order-last col-span-2 border-t border-slate-200 sm:order-none sm:w-44 sm:border-l sm:border-t-0"
              options={[{ value: "", label: t.all }, ...Object.entries(moods).map(([m, color]) => ({ value: m, label: t[m], color }))]} />
            <button aria-label={t.search} className="rounded-full bg-indigo-600 p-3">
              <SearchIcon />
            </button>
          </form>
          <button onClick={() => go("write")} className="mt-3 w-full rounded-full bg-indigo-600 py-4 text-sm font-semibold shadow-xl md:hidden">{t.write}</button>
        </div>
      </section>

      <div className="order-1 mx-auto -mt-4 w-full max-w-[440px] md:max-w-none md:absolute md:right-[-18vh] md:top-1/2 md:ml-0 md:mt-0 md:w-[min(120vh,70vw)] md:-translate-y-1/2">
        <GlobeView onReady={() => setLoaded(true)} pins={pins} focus={focus} onSelect={(p) => open(p)}
          popup={view && <Letter lang={lang} list={view.list} index={view.index} t={t} onStep={step} onClose={close}
            reading={modal?.type === "read"} onRead={(letter) => setModal({ type: "read", letter })} />} />
      </div>

      <AnimatePresence>
        {modal && (
          <Sheet key={modal.type} t={t} onClose={() => setModal(null)}>
            {modal.type === "write" && <WriteForm t={t} lang={lang} onSave={save} />}
            {modal.type === "read" && <ReadLetter letter={modal.letter} t={t} lang={lang} />}
            {modal.type === "about" && <About t={t} onWrite={() => go("write")} />}
            {modal.type === "explore" && <Explore list={shown.slice(0, 10)} t={t} lang={lang} onOpen={(l) => open(l)} />}
          </Sheet>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {result && (
          <ResultPopup ok={result.ok} city={result.d.city} at={result.d.created_at} lang={lang} closeLabel={t.close} onClose={() => setResult(null)}
            onAction={() => (result.ok ? setResult(null) : save(result.d))} />
        )}
      </AnimatePresence>
    </main>
  );
}