"use client";

import { Play } from "lucide-react";

interface GenerateButtonProps {
  isGenerating?: boolean;
  onGenerate?: () => void;
}

export default function GenerateButton({
  isGenerating = false,
  onGenerate,
}: GenerateButtonProps) {
  return (
    <button
      type="button"
      onClick={onGenerate}
      disabled={isGenerating}
      className="
        flex
        w-full
        items-center
        justify-center
        gap-3
        rounded-xl
        bg-cyan-500
        py-4
        font-semibold
        text-black
        transition-all
        hover:bg-cyan-400
        disabled:opacity-50
      "
    >
      <Play size={18} />

      {isGenerating ? "Generating..." : "Generate Motion"}
    </button>
  );
}
