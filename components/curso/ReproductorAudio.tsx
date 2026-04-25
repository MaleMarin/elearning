"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface TranscriptLine {
  at: number;
  text: string;
}

interface ReproductorAudioProps {
  durationSec?: number;
  accent?: string;
  lines?: TranscriptLine[];
  onTimeUpdate?: (time: number) => void;
  markers?: number[];
  pauseOnMarker?: boolean;
}

export function ReproductorAudio({
  durationSec = 23,
  accent = "#DB5227",
  lines = [
    { at: 0, text: "Hola, soy yo. Tuve un problema." },
    { at: 6, text: "Estoy bien pero necesito que me ayudes urgente." },
    { at: 12, text: "Perdí mi celular y estoy usando el de una amiga." },
    { at: 17, text: "Necesito que me transfieras $50.000 ahora." },
    { at: 21, text: "Te explico todo después. Por favor." },
  ],
  onTimeUpdate,
  markers = [],
  pauseOnMarker = false,
}: ReproductorAudioProps) {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [lastMarker, setLastMarker] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  const currentLine = useMemo(() => {
    const sorted = [...lines].sort((a, b) => a.at - b.at);
    let active = sorted[0]?.text ?? "";
    for (const l of sorted) {
      if (time >= l.at) active = l.text;
    }
    return active;
  }, [lines, time]);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => {
      setTime((prev) => {
        const next = Math.min(durationSec, prev + 0.2);
        onTimeUpdate?.(next);
        const markerHit = markers.find((m) => next >= m && (lastMarker == null || m > lastMarker));
        if (markerHit != null) {
          setLastMarker(markerHit);
          if (pauseOnMarker) setPlaying(false);
        }
        if (next >= durationSec) setPlaying(false);
        return next;
      });
    }, 200);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [durationSec, lastMarker, markers, onTimeUpdate, pauseOnMarker, playing]);

  const pct = (time / durationSec) * 100;
  const format = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

  return (
    <div className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full border border-[var(--surface-border)] bg-[rgba(255,255,255,0.06)] grid place-items-center">
          <span aria-hidden>🎙️</span>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="h-14 w-14 rounded-full text-white text-lg font-bold"
          style={{ background: accent, minHeight: 56, minWidth: 56 }}
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="flex-1">
          <div className="relative h-3 rounded-full bg-[rgba(255,255,255,0.15)] overflow-hidden">
            <div className="absolute inset-y-0 left-0" style={{ width: `${pct}%`, background: accent }} />
            <svg className="absolute inset-0 h-full w-full opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
              {Array.from({ length: 24 }, (_, i) => (
                <line
                  key={i}
                  x1={i * 4 + 1}
                  x2={i * 4 + 1}
                  y1={Math.max(1, 3 - ((i + Math.floor(time)) % 3))}
                  y2={Math.min(9, 7 + ((i + Math.floor(time)) % 3))}
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="1.3"
                />
              ))}
            </svg>
          </div>
          <div className="mt-1 flex justify-between text-xs text-[var(--texto-secundario)]">
            <span>{format(time)}</span>
            <span>{format(durationSec)}</span>
          </div>
        </div>
      </div>
      <p
        className="mt-4 rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-3 text-[var(--color-crema)]"
        style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
      >
        {currentLine}
      </p>
    </div>
  );
}
