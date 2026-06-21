"use client";

//============== Import ==============//

import { Volume2 } from "lucide-react";

//============== Types ==============//

interface SoundToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

//============== Component ==============//

export default function SoundToggle({ value, onChange }: SoundToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className="
        flex
        w-full
        items-center
        justify-between
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        px-5
        py-4
        transition-all
        hover:border-cyan-500
      "
    >
      <div className="flex items-center gap-3">
        <Volume2 size={18} className="text-cyan-400" />

        <div className="text-left">
          <p className="font-medium text-white">Keep Original Sound</p>

          <p className="text-xs text-slate-500">
            Preserve audio from reference video
          </p>
        </div>
      </div>

      <div
        className={`
          h-6
          w-11
          rounded-full
          transition-all

          ${value ? "bg-cyan-500" : "bg-slate-700"}
        `}
      >
        <div
          className={`
            mt-0.5
            h-5
            w-5
            rounded-full
            bg-white
            transition-all

            ${value ? "translate-x-5" : "translate-x-0.5"}
          `}
        />
      </div>
    </button>
  );
}
