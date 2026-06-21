"use client";

//============== Import ==============//

import { Clapperboard, Loader2 } from "lucide-react";

//============== Types ==============//

interface GenerateButtonProps {
  isGenerating?: boolean;
  disabled?: boolean;
  cost?: number;
  onGenerate?: () => void;
}

//============== Component ==============//

export default function GenerateButton({
  isGenerating = false,
  disabled = false,
  onGenerate,
}: GenerateButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || isGenerating}
      onClick={onGenerate}
      className="
        flex
        h-14
        w-full
        items-center
        justify-center
        gap-3
        rounded-xl
        bg-cyan-400
        font-semibold
        text-black
        transition-colors
        duration-200
        hover:bg-cyan-300
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    >
      {isGenerating ? (
        <>
          <Loader2 size={20} className="animate-spin" />

          <span>Generating Storyboard...</span>
        </>
      ) : (
        <>
          <Clapperboard size={20} />

          <span>Generate Storyboard</span>
        </>
      )}
    </button>
  );
}
