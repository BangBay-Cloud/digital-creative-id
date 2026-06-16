"use client";

//============== UI ==============//

import FormSection from "@/components/ui/FormSection";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import EmptyState from "@/components/ui/EmptyState";
import TokenCard from "@/components/ui/TokenCard";
import Panel from "@/components/ui/Panel";
import PageHeader from "@/components/ui/PageHeader";
import PreviewPanel from "@/components/ui/PreviewPanel";

//=========== Layout ============//

import DashboardLayout from "@/components/layout/DashboardLayout";

//====== Prompt To Image ========//

import ModelSelector from "@/components/prompt-to-image/ModelSelector";
import PromptBox from "@/components/prompt-to-image/PromptBox";
import ReferenceGallery from "@/components/prompt-to-image/ReferenceGallery";
import GenerateButton from "@/components/prompt-to-image/GenerateButton";
import LoadingState from "@/components/prompt-to-image/LoadingState";

//============ Icon =============//

import { Upload, History, Image, Copy, Download, Trash2 } from "lucide-react";

//============ Hook =============//

import { usePromptToImage } from "@/hooks/usePromptToImage";

//============ Page =============//

export default function PromptToImagePage() {
  const {
    currentToken,

    prompt,
    setPrompt,

    negativePrompt,
    setNegativePrompt,

    aspectRatio,
    setAspectRatio,

    selectedModelId,
    setSelectedModelId,

    referenceImages,
    addReferenceImage,
    removeReferenceImage,

    cost,
    remainingToken,

    resultImage,

    isGenerating,
    generate,
    reset,
    copyPrompt,
    downloadImage,
    deleteResult,
  } = usePromptToImage();

  return (
    <DashboardLayout>
      <div
        className="
          grid
          h-full
          gap-4
          xl:grid-cols-[500px_minmax(0,1fr)]
          items-start
        "
      >
        {/*================ LEFT ================*/}

        <Panel>
          <PageHeader
            icon={<Upload size={20} />}
            title="Prompt To Image"
            description="Generate image using AI model"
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
                selectedModelId={selectedModelId}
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

            <FormSection title="Negative Prompt">
              <Textarea
                rows={4}
                value={negativePrompt}
                onChange={(event) => setNegativePrompt(event.target.value)}
                placeholder="What should not appear..."
              />
            </FormSection>

            <FormSection title="Aspect Ratio">
              <Select
                value={aspectRatio}
                onChange={setAspectRatio}
                options={[
                  {
                    value: "1:1",
                    label: "Square (1:1)",
                  },
                  {
                    value: "4:5",
                    label: "Portrait (4:5)",
                  },
                  {
                    value: "9:16",
                    label: "Story (9:16)",
                  },
                  {
                    value: "16:9",
                    label: "Landscape (16:9)",
                  },
                ]}
              />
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

        {/*================ RIGHT ================*/}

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
                  hover:border-cyan-500
                "
              >
                <Copy size={18} />
              </Button>

              <Button
                onClick={downloadImage}
                className="
                  h-12
                  w-12
                  border-slate-700
                  bg-slate-900
                  p-0
                  hover:border-cyan-500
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
          {isGenerating ? (
            <LoadingState />
          ) : resultImage ? (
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
              <img
                src={resultImage}
                alt="Generated Image"
                className="
                  max-h-110
                  max-w-full
                  rounded-2xl
                  border
                  border-slate-800
                  object-contain
                  shadow-xl
                "
              />
            </div>
          ) : (
            <EmptyState
              icon={<Image size={42} className="text-cyan-400" />}
              title="No Image Generated"
              description="Your generated image will appear here."
            />
          )}
        </PreviewPanel>
      </div>
    </DashboardLayout>
  );
}
