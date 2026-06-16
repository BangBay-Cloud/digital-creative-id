import { Loader2 } from "lucide-react";

interface GenerateButtonProps {
  isGenerating: boolean;
  onGenerate: () => void;
}

export default function GenerateButton({
  isGenerating,
  onGenerate,
}: GenerateButtonProps) {
  return (
    <button
      onClick={onGenerate}
      disabled={isGenerating}
      className="
        w-full
        rounded-lg
        bg-cyan-500
        py-4
        font-bold
        text-black
        transition-all
        hover:bg-cyan-400
        disabled:opacity-60
      "
    >
      {isGenerating ? (
        <div className="flex items-center justify-center gap-2">
          <Loader2
            size={18}
            className="animate-spin"
          />
          Generating...
        </div>
      ) : (
        "Generate"
      )}
    </button>
  );
}