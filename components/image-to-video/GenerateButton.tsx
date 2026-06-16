"use client";

//============== Import ==============//

import { Loader2, Video } from "lucide-react";

//============== Types ==============//

interface GenerateButtonProps {
  isGenerating?: boolean;
  disabled?: boolean;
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

          <span>Generating Video...</span>
        </>
      ) : (
        <>
          <Video size={20} />

          <span>Generate Video</span>
        </>
      )}
    </button>
  );
}
