"use client";

//============== Import ==============//

import { Clapperboard } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import LoadingAnimation from "@/components/ui/LoadingAnimation";

import { StoryboardProject } from "@/types/storyboard";

//============== Types ==============//

interface StoryboardPreviewProps {
  isGenerating?: boolean;
  storyboard?: StoryboardProject | null;
}

//============== Component ==============//

export default function StoryboardPreview({
  isGenerating = false,
  storyboard = null,
}: StoryboardPreviewProps) {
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
            Generating Storyboard...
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
            AI sedang menyusun storyboard berdasarkan informasi produk,
            platform, dan style yang dipilih.
          </p>
        </div>
      </div>
    );
  }

  //============== Empty State ==============//

  if (!storyboard) {
    return (
      <EmptyState
        icon={<Clapperboard size={42} className="text-cyan-400" />}
        title="No Storyboard Generated"
        description="Your generated storyboard will appear here."
      />
    );
  }

  //============== Result ==============//

  return (
    <div
      className="
        flex
        h-full
        w-full
        flex-col
        gap-5
        overflow-y-auto
        p-6
      "
    >
      {/* PROJECT INFO */}

      <div
        className="
          rounded-lg
          border
          border-slate-800
          bg-slate-900
          p-5
        "
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs text-slate-500">PRODUCT</p>

            <p className="mt-1 font-semibold text-white">
              {storyboard.productName}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">CATEGORY</p>

            <p className="mt-1 font-semibold text-white">
              {storyboard.category}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">PLATFORM</p>

            <p className="mt-1 font-semibold text-white">
              {storyboard.platform}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">STYLE</p>

            <p className="mt-1 font-semibold text-white">{storyboard.style}</p>
          </div>
        </div>
      </div>

      {/* SCENES */}

      {storyboard.scenes.map((scene) => (
        <div
          key={scene.id}
          className="
            rounded-lg
            border
            border-slate-800
            bg-slate-900/50
            p-5
          "
        >
          {/* HEADER */}

          <div className="mb-5 flex items-center justify-between">
            <div>
              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  text-cyan-400
                "
              >
                Scene {scene.id}
              </p>

              <h3
                className="
                  mt-2
                  text-xl
                  font-bold
                  text-white
                "
              >
                {scene.title}
              </h3>
            </div>

            <div
              className="
                rounded-xl
                border
                border-cyan-500/20
                bg-cyan-500/10
                px-3
                py-2
                text-sm
                font-semibold
                text-cyan-400
              "
            >
              {scene.duration}
            </div>
          </div>

          {/* CONTENT */}

          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500">VISUAL</p>

              <p className="mt-1 leading-7 text-slate-200">{scene.visual}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">CAMERA</p>

              <p className="mt-1 text-slate-200">{scene.camera}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">MOTION</p>

              <p className="mt-1 text-slate-200">{scene.motion}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">DIALOG</p>

              <p className="mt-1 leading-7 text-slate-200">{scene.dialog}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">VOICE</p>

              <p className="mt-1 text-slate-200">{scene.voice}</p>
            </div>

            {scene.cta && (
              <div>
                <p className="text-xs text-slate-500">CTA</p>

                <p
                  className="
                    mt-1
                    font-semibold
                    text-cyan-400
                  "
                >
                  {scene.cta}
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
