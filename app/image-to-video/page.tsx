"use client";

//============== UI ==============//

import TokenCard from "@/components/ui/TokenCard";
import PageHeader from "@/components/ui/PageHeader";
import FormSection from "@/components/ui/FormSection";
import Panel from "@/components/ui/Panel";
import PreviewPanel from "@/components/ui/PreviewPanel";
import Button from "@/components/ui/Button";

//=========== Layout ============//

import DashboardLayout from "@/components/layout/DashboardLayout";

//======== Image To Video ========//

import ReferenceGallery from "@/components/image-to-video/ReferenceGallery";
import ModelSelector from "@/components/image-to-video/ModelSelector";
import PromptBox from "@/components/image-to-video/PromptBox";
import DurationSelector from "@/components/image-to-video/DurationSelector";
import AspectRatio from "@/components/image-to-video/AspectRatio";
import GenerateButton from "@/components/image-to-video/GenerateButton";
import ResultPreview from "@/components/image-to-video/ResultPreview";

//============ Icon =============//

import { Film, History, Copy, Download, Trash2 } from "lucide-react";

//============ Constant =============//

import { MODELS } from "@/constants/models";

//============ Hook =============//

import { useImageToVideo } from "@/hooks/useImageToVideo";

export default function ImageToVideoPage() {
  const {
    // Token

    currentToken,

    // Model

    selectedModelId,
    setSelectedModelId,

    // Prompt

    prompt,
    setPrompt,

    // Duration

    duration,
    setDuration,

    // Aspect Ratio

    aspectRatio,
    setAspectRatio,

    // Reference

    referenceImages,
    addReferenceImage,
    removeReferenceImage,

    // Result

    resultVideo,

    // Cost

    cost,
    remainingToken,

    // Loading

    isGenerating,

    // Action

    generate,
    reset,
    copyPrompt,
    downloadVideo,
    deleteResult,
  } = useImageToVideo();

  return (
    <DashboardLayout>
      <div
        className="
          grid
          gap-4
          xl:grid-cols-[500px_minmax(0,1fr)]
          items-start
        "
      >
        {/*================ LEFT PANEL ================*/}

        <Panel>
          <PageHeader
            icon={<Film size={20} />}
            title="Image To Video"
            description="Generate video using AI model"
          />

          <div
            className="
              flex-1
              space-y-5
              overflow-y-auto
              p-5
            "
          >
            <FormSection title="AI Model">
              <ModelSelector
                models={MODELS}
                value={selectedModelId}
                onChange={setSelectedModelId}
              />
            </FormSection>

            <ReferenceGallery
              referenceImages={referenceImages}
              addReferenceImage={addReferenceImage}
              removeReferenceImage={removeReferenceImage}
            />

            <FormSection title="Prompt">
              <PromptBox value={prompt} onChange={setPrompt} />
            </FormSection>

            <FormSection title="Duration">
              <DurationSelector value={duration} onChange={setDuration} />
            </FormSection>

            <FormSection title="Aspect Ratio">
              <AspectRatio value={aspectRatio} onChange={setAspectRatio} />
            </FormSection>

            <TokenCard
              currentToken={currentToken}
              cost={cost}
              remainingToken={remainingToken}
            />

            <div className="flex gap-3">
              <div className="flex-4">
                <GenerateButton
                  isGenerating={isGenerating}
                  onGenerate={generate}
                />
              </div>

              <div className="flex-1">
                <Button
                  onClick={reset}
                  className="
                    h-full
                    w-full
                    border-red-500/20
                    bg-red-500/10
                    text-red-400
                    hover:bg-red-500/20
                  "
                >
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </Panel>
        {/*================ RIGHT PANEL ================*/}

        <PreviewPanel
          title="Result Preview"
          icon={<History size={18} className="text-cyan-400" />}
          action={
            <div className="flex gap-2">
              <Button
                onClick={copyPrompt}
                className="
                  h-12
                  w-12
                  border-slate-700
                  bg-slate-900
                  p-0
                "
              >
                <Copy size={18} />
              </Button>

              <Button
                onClick={downloadVideo}
                className="
                  h-12
                  w-12
                  border-slate-700
                  bg-slate-900
                  p-0
                "
              >
                <Download size={18} />
              </Button>

              <Button
                onClick={deleteResult}
                className="
                  h-12
                  w-12
                  border-red-500/20
                  bg-red-500/10
                  p-0
                  text-red-400
                  hover:bg-red-500/20
                "
              >
                <Trash2 size={18} />
              </Button>
            </div>
          }
        >
          <ResultPreview
            isGenerating={isGenerating}
            videoUrl={resultVideo}
            prompt={prompt}
          />
        </PreviewPanel>
      </div>
    </DashboardLayout>
  );
}
