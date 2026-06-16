"use client";

import { useState } from "react";

export default function ModeSelector() {
  const [mode, setMode] = useState("standard");

  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => setMode("standard")}
        className={`
          rounded-xl
          border
          py-3
          text-sm
          font-semibold
          transition-all

          ${
            mode === "standard"
              ? "border-cyan-500 bg-cyan-500 text-black"
              : "border-slate-700 bg-slate-900 text-slate-300"
          }
        `}
      >
        Standard
      </button>

      <button
        type="button"
        onClick={() => setMode("pro")}
        className={`
          rounded-xl
          border
          py-3
          text-sm
          font-semibold
          transition-all

          ${
            mode === "pro"
              ? "border-cyan-500 bg-cyan-500 text-black"
              : "border-slate-700 bg-slate-900 text-slate-300"
          }
        `}
      >
        Pro
      </button>
    </div>
  );
}
