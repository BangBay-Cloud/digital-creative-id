"use client";

//============== Import ==============//

import { Film, Play } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import LoadingAnimation from "@/components/ui/LoadingAnimation";

//============== Types ==============//

interface ResultPreviewProps {
  isGenerating?: boolean;
  videoUrl?: string | null;
  prompt?: string;
}

//============== Component ==============//

export default function ResultPreview({
  isGenerating = false,
  videoUrl = null,
  prompt = "",
}: ResultPreviewProps) {
  //============== Loading ==============//

  if (isGenerating) {
    return (
      <div
        className="
          flex
          min-h-155
          items-center
          justify-center
          rounded-3xl
          border
          border-slate-800
          bg-slate-950
        "
      >
        <div
          className="
            flex
            flex-col
            items-center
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
            Generating Video...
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
            AI sedang membuat video berdasarkan prompt dan model yang telah
            dipilih.
          </p>
        </div>
      </div>
    );
  }

  //============== Empty State ==============//

  if (!videoUrl) {
    return (
      <EmptyState
        icon={<Film size={42} className="text-cyan-400" />}
        title="No Video Generated"
        description="Video hasil AI akan muncul di sini setelah proses generate selesai."
      />
    );
  }

  //============== Result ==============//

  return (
    <div
      className="
        flex
        min-h-155
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
      "
    >
      {/*============== Video ==============*/}

      <div
        className="
          flex
          flex-1
          items-center
          justify-center
          overflow-hidden
          p-8
        "
      >
        <div
          className="
            relative
            flex
            h-full
            w-full
            items-center
            justify-center
            overflow-hidden
            rounded-2xl
            border
            border-slate-800
            bg-black
          "
        >
          <video
            controls
            className="
              max-h-120
              max-w-full
              object-contain
            "
          >
            <source src={videoUrl} type="video/mp4" />
          </video>

          <div
            className="
              absolute
              bottom-4
              right-4
            "
          >
            <div
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-black/70
                px-3
                py-2
                backdrop-blur
              "
            >
              <Play size={15} className="text-cyan-400" />

              <span className="text-xs text-white">AI Video</span>
            </div>
          </div>
        </div>
      </div>

      {/*============== Prompt ==============*/}

      <div
        className="
          border-t
          border-slate-800
          bg-slate-900/50
          p-5
        "
      >
        <p
          className="
            text-xs
            uppercase
            tracking-[0.25em]
            text-slate-500
          "
        >
          Motion Prompt
        </p>

        <p
          className="
            mt-3
            text-sm
            leading-7
            text-slate-300
          "
        >
          {prompt || "No prompt available"}
        </p>
      </div>
    </div>
  );
}
