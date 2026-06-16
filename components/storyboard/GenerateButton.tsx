"use client";

import { Loader2, Sparkles, Clapperboard } from "lucide-react";

interface GenerateButtonProps {
  isGenerating?: boolean;
  disabled?: boolean;
  cost?: number;
  onGenerate?: () => void;
}

export default function GenerateButton({
  isGenerating = false,
  disabled = false,
  cost = 10,
  onGenerate,
}: GenerateButtonProps) {
  return (
    <div className="space-y-4">
      {/* TOKEN INFO */}

      <div
        className="
          flex
          items-center
          justify-between
          rounded-3xl
          border
          border-slate-800
          bg-slate-900
          p-5
        "
      >
        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              bg-cyan-500/10
            "
          >
            <Sparkles size={22} className="text-cyan-400" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Estimated Cost
            </p>

            <h3 className="mt-1 text-xl font-bold">{cost} Token</h3>
          </div>
        </div>

        <div
          className="
            rounded-2xl
            border
            border-cyan-500/30
            bg-cyan-500/10
            px-4
            py-2
            text-sm
            font-semibold
            text-cyan-400
          "
        >
          AI STORYBOARD
        </div>
      </div>

      {/* GENERATE BUTTON */}

      <button
        type="button"
        disabled={disabled || isGenerating}
        onClick={onGenerate}
        className="
          flex
          h-16
          w-full
          items-center
          justify-center
          gap-3
          rounded-xl
          bg-cyan-400
          text-lg
          font-bold
          text-black
          transition-all
          duration-300
          hover:scale-[1.01]
          hover:bg-cyan-300
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {isGenerating ? (
          <>
            <Loader2 size={22} className="animate-spin" />
            Generating Storyboard...
          </>
        ) : (
          <>
            <Clapperboard size={22} />
            Generate Storyboard
          </>
        )}
      </button>

      {/* INFO */}

      <div
        className="
          rounded-xl
          border
          border-slate-800
          bg-slate-900/50
          p-4
        "
      >
        <p className="text-sm text-slate-400 leading-7">
          AI akan menghasilkan storyboard lengkap yang berisi{" "}
          <span className="font-semibold text-white">
            scene, visual, dialog, camera movement, voice, motion, dan CTA
          </span>{" "}
          berdasarkan informasi produk yang telah Anda masukkan.
        </p>
      </div>
    </div>
  );
}
