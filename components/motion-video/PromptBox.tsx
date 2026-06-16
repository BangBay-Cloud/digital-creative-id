"use client";

import { Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";

export default function PromptBox() {
  const [prompt, setPrompt] = useState("");

  return (
    <div
      className="
        overflow-hidden
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        transition-all
        duration-300
        focus-within:border-cyan-500
      "
    >
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe the motion...

Example :

The character walks naturally toward the camera while smiling softly. Hair moves with the wind. Keep facial identity consistent, smooth cinematic camera movement, realistic body motion, high quality, 4K."
        className="
          h-48
          w-full
          resize-none
          bg-transparent
          p-5
          text-sm
          leading-7
          text-white
          outline-none
          placeholder:text-slate-500
        "
      />

      <div
        className="
          flex
          items-center
          justify-between
          border-t
          border-slate-800
          bg-slate-950/70
          px-4
          py-3
        "
      >
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-cyan-400" />

          <p className="text-xs text-slate-500">
            {prompt.length} / 2000 Characters
          </p>
        </div>

        <button
          type="button"
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-slate-700
            bg-slate-900
            px-4
            py-2
            text-xs
            font-semibold
            transition-all
            hover:border-cyan-500
            hover:text-cyan-400
          "
        >
          <Wand2 size={15} />
          AI Improve
        </button>
      </div>
    </div>
  );
}
