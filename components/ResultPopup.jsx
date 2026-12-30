"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { cityName, formatDate } from "@/lib/data";
import { CloseIcon } from "./Icons";

// judul, sorotan, penjelasan, tombol
const copy = {
  id: { ok: ["Suratmu", "sudah terbit", "Pinnya sudah ada di bola dunia. Siapa tahu ada yang sedang butuh membacanya.", "Lihat suratku"], fail: ["Suratmu", "belum terkirim", "Periksa koneksimu, lalu coba lagi. Isi formulirmu masih ada.", "Coba lagi"] },
  en: { ok: ["Your letter", "is live", "Its pin is on the globe now. Someone may need to read it.", "View my letter"], fail: ["Your letter", "wasn't sent", "Check your connection and try again. Your form is still filled in.", "Try again"] },
  jp: { ok: ["手紙を", "公開しました", "地球にピンが立ちました。必要としている誰かに届くかもしれません。", "手紙を見る"], fail: ["手紙を", "送れませんでした", "接続を確認して、もう一度お試しください。入力内容は残っています。", "再試行"] },
  es: { ok: ["Tu carta", "ya está publicada", "Su pin ya está en el globo. Quizá alguien necesite leerla.", "Ver mi carta"], fail: ["Tu carta", "no se envió", "Revisa tu conexión e inténtalo de nuevo. El formulario sigue completo.", "Reintentar"] },
};

export default function ResultPopup({ ok, city, at, lang, closeLabel, onAction, onClose }) {
  const [title, accent, desc, action] = copy[lang][ok ? "ok" : "fail"];
  useEffect(() => {
    const esc = (e) => { if (e.key !== "Escape") return; e.stopPropagation(); onClose(); };
    addEventListener("keydown", esc, true);
    return () => removeEventListener("keydown", esc, true);
  }, [onClose]);

  const ink = ok ? "text-indigo-700" : "text-pink-700";
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-indigo-950/70 p-4 backdrop-blur-sm">
      <motion.div role="alertdialog" aria-modal="true" aria-labelledby="result-title" initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} className="relative max-h-[92dvh] w-full max-w-sm overflow-y-auto rounded-[2rem] p-2 text-center text-indigo-950 shadow-2xl"
        style={{ background: "repeating-linear-gradient(-45deg,#ff5d8f 0 12px,#fff 12px 20px,#6366f1 20px 32px,#fff 32px 40px)" }}>
        <div className="rounded-[1.6rem] bg-white px-6 pb-6">
          {/* Surat keluar dari amplop; kalau gagal, tetap terselip */}
          <svg aria-hidden="true" viewBox="0 0 240 170" className="mx-auto w-56 pt-5">
            <path d="M30 75L120 20l90 55z" fill="#c7d2fe" />
            <motion.g initial={{ y: 45 }} animate={{ y: ok ? 0 : 35 }} transition={{ delay: 0.25, type: "spring", damping: 14 }}>
              <rect x="50" y="32" width="140" height="105" rx="8" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
              <path d="M66 54h70M66 68h108M66 82h90" stroke="#a5b4fc" strokeWidth="5" strokeLinecap="round" />
            </motion.g>
            <path d="M30 75l90 55 90-55v80a10 10 0 01-10 10H40a10 10 0 01-10-10z" fill="#818cf8" />
            <path d="M32 163l74-48q14-9 28 0l74 48" fill="#6366f1" />
            <circle cx="120" cy="130" r="17" fill={ok ? "#ff5d8f" : "#9d174d"} />
            <path d={ok ? "M120 138c-12-8-10-17-4-17q3 0 4 4 1-4 4-4c6 0 8 9-4 17z" : "M120 121v11M120 139v.5"} fill={ok ? "#fff" : "none"} stroke="#fff" strokeWidth={ok ? 0 : 4} strokeLinecap="round" />
          </svg>
          {/* Cap pos: kota dan waktu terbit */}
          <motion.div initial={{ scale: 1.8, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -6 }} transition={{ delay: 0.55 }} className={`mx-auto mt-4 w-max max-w-full rounded-2xl border-2 border-dashed border-current px-5 py-2 ${ink}`}>
            <p className="break-words text-base font-extrabold">{cityName(city, lang)}</p>
            {ok && at && <time dateTime={at} className="block text-xs tabular-nums">{formatDate(at, lang)}</time>}
          </motion.div>
          <h2 id="result-title" className="mt-5 text-2xl font-extrabold leading-tight">{title} {accent}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{desc}</p>
          <button autoFocus onClick={onAction} className={`mt-5 w-full rounded-full py-3.5 text-sm font-bold text-white ${ok ? "bg-indigo-600 hover:bg-indigo-700" : "bg-pink-700 hover:bg-pink-800"}`}>{action}</button>
        </div>
        <button onClick={onClose} aria-label={closeLabel} className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-indigo-50 text-indigo-700"><CloseIcon /></button>
      </motion.div>
    </motion.div>
  );
}
