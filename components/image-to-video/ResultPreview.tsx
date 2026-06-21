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
            Generating Video...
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
        description="Your generated video will appear here."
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
        p-12
      "
    >
      <video
        controls
        className="
          max-h-155
          max-w-full
          rounded-2xl
          border
          border-slate-800
          object-contain
        "
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </div>
  );
}
