"use client";

//============== Import ==============//

import { Film } from "lucide-react";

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
}: ResultPreviewProps) {
  //============== Loading ==============//

  if (isGenerating) {
    return (
      <div
        className="
          flex
          min-h-155
          w-full
          items-center
          justify-center
          overflow-hidden
          p-12
        "
      >
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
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
            Generating Motion...
          </h2>

          <p
            className="
              mt-3
              max-w-110
              text-sm
              leading-7
              text-slate-500
            "
          >
            AI sedang membuat motion video berdasarkan prompt dan model yang
            telah dipilih.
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
        title="No Motion Generated"
        description="Your generated motion video will appear here."
      />
    );
  }

  //============== Result ==============//

  return (
    <div
      className="
        flex
        min-h-155
        w-full
        items-center
        justify-center
        overflow-hidden
        p-10
      "
    >
      <div
        className="
          relative
          w-full
          overflow-hidden
          rounded-2xl
          border
          border-slate-800
          bg-black
          shadow-2xl
        "
      >
        <video
          controls
          className="
            max-h-155
            w-full
            object-contain
          "
        >
          <source src={videoUrl} type="video/mp4" />
        </video>

        <div
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-0
            h-28
            bg-linear-to-t
            from-black/70
            via-black/20
            to-transparent
          "
        />

        <div
          className="
            absolute
            bottom-5
            left-5
            rounded-xl
            border
            border-cyan-500/20
            bg-black/50
            px-4
            py-2
            text-xs
            font-medium
            text-cyan-300
            backdrop-blur-md
          "
        >
          Motion AI Preview
        </div>
      </div>
    </div>
  );
}
