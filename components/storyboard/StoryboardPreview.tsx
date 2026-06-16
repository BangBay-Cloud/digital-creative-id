"use client";

//============== Import ==============//

import {
  CheckCircle2,
  Clapperboard,
  Copy,
  Download,
  FileText,
} from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import LoadingAnimation from "@/components/ui/LoadingAnimation";

//============== Types ==============//

interface StoryboardPreviewProps {
  isGenerating?: boolean;
  storyboard?: string;
}

//============== Component ==============//

export default function StoryboardPreview({
  isGenerating = false,
  storyboard = "",
}: StoryboardPreviewProps) {
  //============== Action ==============//

  async function copyStoryboard() {
    if (!storyboard) return;

    await navigator.clipboard.writeText(storyboard);
  }

  //============== Loading ==============//

  if (isGenerating) {
    return (
      <div
        className="
          flex
          h-full
          min-h-155
          flex-col
          items-center
          justify-center
          rounded-3xl
          border
          border-slate-800
          bg-slate-950
          text-center
        "
      >
        <LoadingAnimation variant="orbit" />

        <h2
          className="
            mt-8
            text-2xl
            font-bold
            text-white
          "
        >
          Generating Storyboard...
        </h2>

        <p
          className="
            mt-3
            max-w-md
            text-sm
            leading-7
            text-slate-500
          "
        >
          AI sedang menyusun scene, dialog, visual, camera movement, voice,
          motion, dan CTA.
        </p>
      </div>
    );
  }

  //============== Empty ==============//

  if (!storyboard) {
    return (
      <EmptyState
        icon={<Clapperboard size={42} className="text-cyan-400" />}
        title="No Storyboard"
        description="Hasil storyboard AI akan muncul di sini setelah proses generate selesai."
      />
    );
  }
  //============== Result ==============//

  return (
    <div
      className="
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-xl
        border
        border-slate-800
        bg-slate-950
      "
    >
      {/*============== Header ==============*/}

      <div
        className="
          flex
          items-center
          justify-between
          border-b
          border-slate-800
          p-6
        "
      >
        <div>
          <p
            className="
              text-xs
              uppercase
              tracking-[0.3em]
              text-cyan-400
            "
          >
            AI STORYBOARD
          </p>

          <h2
            className="
              mt-2
              text-2xl
              font-bold
            "
          >
            Storyboard Preview
          </h2>
        </div>

        <div className="flex gap-3">
          <button
            onClick={copyStoryboard}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-slate-800
              bg-slate-900
              transition-all
              hover:border-cyan-500
            "
          >
            <Copy size={18} />
          </button>

          <button
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-slate-800
              bg-slate-900
              transition-all
              hover:border-cyan-500
            "
          >
            <Download size={18} />
          </button>
        </div>
      </div>

      {/*============== Status ==============*/}

      <div
        className="
          border-b
          border-slate-800
          bg-slate-900/50
          px-6
          py-4
        "
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 size={18} className="text-cyan-400" />

          <span className="text-sm text-slate-300">
            Storyboard berhasil dibuat oleh AI
          </span>
        </div>
      </div>

      {/*============== Content ==============*/}

      <div
        className="
          flex-1
          overflow-y-auto
          p-5
        "
      >
        <div
          className="
            rounded-2xl
            border
            border-slate-800
            bg-slate-900
            p-5
          "
        >
          <div className="mb-5 flex items-center gap-3">
            <FileText size={20} className="text-cyan-400" />

            <h3 className="text-xl font-bold">Generated Storyboard</h3>
          </div>
          <pre
            className="
              whitespace-pre-wrap
              wrap-break-word
              font-sans
              text-sm
              leading-7
              text-slate-300
            "
          >
            {storyboard}
          </pre>
        </div>
      </div>

      {/*============== Footer ==============*/}

      <div
        className="
          border-t
          border-slate-800
          bg-slate-900/50
          p-4
        "
      >
        <div className="grid grid-cols-3 gap-4">
          <div
            className="
              rounded-xl
              border
              border-slate-800
              bg-slate-950
              p-4
              text-center
            "
          >
            <p className="text-xs text-slate-500">Export</p>

            <h4 className="mt-2 font-bold">Markdown</h4>
          </div>

          <div
            className="
              rounded-xl
              border
              border-slate-800
              bg-slate-950
              p-4
              text-center
            "
          >
            <p className="text-xs text-slate-500">Platform</p>

            <h4 className="mt-2 font-bold">TikTok</h4>
          </div>

          <div
            className="
              rounded-xl
              border
              border-slate-800
              bg-slate-950
              p-4
              text-center
            "
          >
            <p className="text-xs text-slate-500">Status</p>

            <h4
              className="
                mt-2
                font-bold
                text-cyan-400
              "
            >
              Ready
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
