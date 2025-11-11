import React, { useEffect, useMemo, useRef, useState } from "react";
<label className="text-sm text-slate-600">Tonhöhe: {pitch.toFixed(1)}</label>
<input type="range" min={0.6} max={1.6} step={0.1} value={pitch} onChange={(e) => setPitch(parseFloat(e.target.value))} className="w-full" />
</div>


<label className="inline-flex items-center gap-2 text-sm text-slate-700">
<input type="checkbox" checked={autoSpeak} onChange={(e) => setAutoSpeak(e.target.checked)} />
Antworten automatisch vorlesen
</label>


<div className="mt-2">
<div className="flex items-center gap-2 text-slate-700 mb-2">
<Sparkles className="w-4 h-4" />
<h3 className="font-semibold">Schnellstart-Themen</h3>
</div>
<div className="flex flex-wrap gap-2">
{SUBJECTS.map((s) => (
<button
key={s.key}
onClick={() => setInput(s.sample)}
className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm"
>
<span className="text-slate-700">{s.icon}</span>
{s.label}
</button>
))}
</div>
</div>


<div className="mt-auto text-xs text-slate-500">
<p className="mb-2">Tipps:</p>
<ul className="list-disc ml-4 space-y-1">
<li>Chrome/Edge bieten die beste Spracherkennung.</li>
<li>Wenn die Stimme nicht passt, andere in der Liste wählen.</li>
<li>Backend anbinden: <code>/api/chat</code> im Code ersetzen.</li>
</ul>
</div>
</aside>
</main>


{/* Aufnahme-Indikator */}
<AnimatePresence>
{recording && (
<motion.div
initial={{ y: 80, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
exit={{ y: 80, opacity: 0 }}
className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-rose-600 text-white rounded-full px-4 py-2 shadow-lg flex items-center gap-3"
>
<Mic className="w-4 h-4" />
<Waveform />
<span className="text-sm">Aufnahme läuft … sprich bitte klar und deutlich</span>
</motion.div>
)}
</AnimatePresence>
</div>
);
}


// ---- Kleines animiertes Wellen-Widget ----
function Waveform() {
return (
<div className="flex items-end gap-[3px]" aria-hidden>
{[6, 10, 14, 10, 6].map((h, i) => (
<motion.span
key={i}
initial={{ height: h }}
animate={{ height: [6, 16, 8, 14, 6][i] }}
transition={{ repeat: Infinity, duration: 0.8, repeatType: "mirror", delay: i * 0.05 }}
className="w-[3px] bg-white/90 rounded"
style={{ height: h }}
/>
))}
</div>
);
}