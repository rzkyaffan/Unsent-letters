"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { cityName } from "@/lib/data";
import { CloseIcon } from "./Icons";

// judul, sorotan, penjelasan, tombol
const copy = {
  id: { ok: ["Suratmu", "sudah terbit", "Pinnya sudah ada di bola dunia. Siapa tahu ada yang sedang butuh membacanya.", "Lihat suratku"], fail: ["Suratmu", "belum terkirim", "Periksa koneksimu, lalu coba lagi. Isi formulirmu masih ada.", "Coba lagi"] },
  en: { ok: ["Your letter", "is live", "Its pin is on the globe now. Someone may need to read it.", "View my letter"], fail: ["Your letter", "wasn't sent", "Check your connection and try again. Your form is still filled in.", "Try again"] },
  jp: { ok: ["手紙を", "公開しました", "地球にピンが立ちました。必要としている誰かに届くかもしれません。", "手紙を見る"], fail: ["手紙を", "送れませんでした", "接続を確認して、もう一度お試しください。入力内容は残っています。", "再試行"] },
  es: { ok: ["Tu carta", "ya está publicada", "Su pin ya está en el globo. Quizá alguien necesite leerla.", "Ver mi carta"], fail: ["Tu carta", "no se envió", "Revisa tu conexión e inténtalo de nuevo. El formulario sigue completo.", "Reintentar"] },
};

export default function ResultPopup({ ok, city, lang, closeLabel, onAction, onClose }) {
  const [title, accent, desc, action] = copy[lang][ok ? "ok" : "fail"];
  useEffect(() => {
    const esc = (e) => { if (e.key !== "Escape") return; e.stopPropagation(); onClose(); };
    addEventListener("keydown", esc, true);
    return () => removeEventListener("keydown", esc, true);
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm">
      <motion.div role="alertdialog" aria-modal="true" aria-labelledby="result-title" initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="relative grid max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-3 text-indigo-950 shadow-2xl md:grid-cols-[5fr_6fr]">
        <div aria-hidden="true" className={`grid min-h-[170px] place-items-center rounded-2xl bg-gradient-to-br md:min-h-[270px] ${ok ? "from-indigo-300 via-indigo-600 to-indigo-950" : "from-pink-300 via-pink-500 to-purple-950"}`}>
          <svg viewBox="0 0 220 170" className="w-1/2 drop-shadow-[0_0_18px_rgba(199,210,254,.6)] md:w-4/5">
            <rect x="20" y="40" width="180" height="115" rx="24" fill="#eef2ff" />
            <path d="M28 52L98 106q12 9 24 0l70-54" fill="none" stroke="#818cf8" strokeWidth="9" strokeLinecap="round" />
            <circle cx="190" cy="42" r="26" fill={ok ? "#ffb020" : "#c9245c"} stroke="#fff" strokeWidth="5" />
            <path d={ok ? "M178 43l8 8 16-17" : "M190 29v15M190 55v1"} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="self-center px-3 py-6 md:pl-7">
          <h2 id="result-title" className="text-3xl font-extrabold leading-tight tracking-tight">
            {title} <em className={`font-medium ${ok ? "text-indigo-600" : "text-pink-700"}`}>{accent}</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">{desc}</p>
          <div className={`mt-6 flex items-center gap-2 rounded-full p-1.5 ${ok ? "bg-indigo-50" : "bg-pink-50"}`}>
            <span className="min-w-0 flex-1 truncate pl-4 text-sm text-slate-500">{cityName(city, lang)}</span>
            <button autoFocus onClick={onAction} className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold text-white ${ok ? "bg-indigo-600" : "bg-pink-700"}`}>{action}</button>
          </div>
        </div>
        <button onClick={onClose} aria-label={closeLabel} className="absolute right-5 top-5 h-9 w-9 rounded-full bg-indigo-50 text-indigo-700"><CloseIcon /></button>
      </motion.div>
    </motion.div>
  );
}
