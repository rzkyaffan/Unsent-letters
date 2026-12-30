"use client";
import { useEffect, useState } from "react";

// Data kota seluruh dunia dari Open-Meteo Geocoding (tanpa API key)
// Wikidata menyimpan nama tempat dalam banyak bahasa (termasuk katakana)
async function fromWikidata(name, code, signal) {
  const get = async (params) => {
    const res = await fetch(`https://www.wikidata.org/w/api.php?format=json&origin=*&${new URLSearchParams(params)}`, { signal });
    if (!res.ok) throw new Error(res.status);
    return res.json();
  };
  const found = (await get({ action: "wbsearchentities", search: name, language: code, uselang: code, type: "item", limit: 20 })).search || [];
  if (!found.length) return [];
  const { entities } = await get({ action: "wbgetentities", ids: found.map((x) => x.id).join("|"), props: "claims|labels|descriptions", languages: code, languagefallback: 1 });
  const places = found.map((x) => entities[x.id]).filter((e) => e?.claims?.P625?.[0]?.mainsnak?.datavalue);
  const populated = places.filter((e) => e.claims.P1082); // utamakan yang punya data penduduk
  return (populated.length ? populated : places).slice(0, 5).map((e) => {
    const p = e.claims.P625[0].mainsnak.datavalue.value;
    return { id: e.id, city: e.labels?.[code]?.value || name, area: e.descriptions?.[code]?.value || "", lat: p.latitude, lng: p.longitude };
  });
}

export async function findCities(input, lang, signal) {
  const name = input.trim();
  const ui = lang === "jp" ? "ja" : lang;
  // Huruf non-Latin: tentukan bahasanya dari tulisan, bukan dari bahasa tampilan
  const script = /[\u3040-\u30ff\u3400-\u9fff]/.test(name) ? "ja" : /[\uac00-\ud7af]/.test(name) ? "ko" : /[\u0400-\u04ff]/.test(name) ? "ru" : /[\u0600-\u06ff]/.test(name) ? "ar" : null;
  if (script) {
    const hits = await fromWikidata(name, script, signal).catch(() => []);
    return hits.length ? hits : fromOpenMeteo(name, script, signal);
  }
  const hits = await fromOpenMeteo(name, ui, signal).catch(() => []);
  return hits.length ? hits : fromWikidata(name, ui, signal);
}

async function fromOpenMeteo(name, code, signal) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?count=20&language=${code}&name=${encodeURIComponent(name)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(res.status);
  const all = (await res.json()).results || [];
  // Satu nama kota per negara: ambil yang paling relevan (urutan pertama)
  const unique = all.filter((r, i) => all.findIndex((x) => x.name === r.name && x.country_code === r.country_code) === i);
  return unique.slice(0, 5).map((r) => ({ id: r.id, city: r.name, area: [r.admin1, r.country].filter(Boolean).join(", "), lat: r.latitude, lng: r.longitude }));
}

export default function CityInput({ value, lang, onText, onPick, className = "", wrap = "", placeholder }) {
  const [list, setList] = useState([]);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    setList([]);
    if (!typing || value.trim().length < 2) return;
    const stop = new AbortController();
    const wait = setTimeout(() => findCities(value, lang, stop.signal).then(setList).catch(() => {}), 350);
    return () => { clearTimeout(wait); stop.abort(); };
  }, [value, lang, typing]);
  const pick = (c) => { setTyping(false); onPick(c); };
  return (
    <div className={`relative min-w-0 ${wrap}`} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setTyping(false)}>
      <input className={`w-full ${className}`} placeholder={placeholder} aria-label={placeholder} autoComplete="off" value={value}
        onChange={(e) => { setTyping(true); onText(e.target.value); }}
        onKeyDown={(e) => { if (e.nativeEvent.isComposing) return;
          if (e.key === "Enter" && list[0]) { e.preventDefault(); pick(list[0]); } }} />
      {list.length > 0 && <ul className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl bg-white p-1.5 text-sm text-slate-800 shadow-2xl ring-1 ring-indigo-100">
        {list.map((c) => <li key={c.id}><button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(c)} className="w-full rounded-xl px-3 py-2 text-left hover:bg-indigo-50"><b>{c.city}</b><span className="block text-xs text-slate-500">{c.area}</span></button></li>)}
      </ul>}
    </div>
  );
}
