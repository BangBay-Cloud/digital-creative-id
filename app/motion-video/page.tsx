"use client";

//============== Import ==============//

import { MODELS } from "@/constants/models";

import { Copy, Download, Play, Trash2 } from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import Panel from "@/components/ui/Panel";
import PreviewPanel from "@/components/ui/PreviewPanel";
import PageHeader from "@/components/ui/PageHeader";
import FormSection from "@/components/ui/FormSection";
import TokenCard from "@/components/ui/TokenCard";
import Button from "@/components/ui/Button";

import ModelSelector from "@/components/motion-video/ModelSelector";
import ImageUpload from "@/components/motion-video/UploadBox";
import VideoUpload from "@/components/motion-video/VideoUpload";
import ModeSelector from "@/components/motion-video/ModeSelector";
import OrientationSelector from "@/components/motion-video/OrientationSelector";
import PromptBox from "@/components/motion-video/PromptBox";
import SoundToggle from "@/components/motion-video/SoundToggle";
import GenerateButton from "@/components/motion-video/GenerateButton";
import ResultPreview from "@/components/motion-video/ResultPreview";

import { useMotionVideo } from "@/hooks/useMotionVideo";

//============== Component ==============//

export default function MotionVideoPage() {
  const {
    currentToken,
    cost,
    remainingToken,

    selectedModelId,
    setSelectedModelId,

    image,
    setImage,

    video,
    setVideo,

    prompt,
    setPrompt,

    soundEnabled,
    setSoundEnabled,

    isGenerating,
    generate,

    resultVideo,

    copyPrompt,
    downloadVideo,
    deleteResult,

    reset,
  } = useMotionVideo();

  return (
    <DashboardLayout>
      <div
        className="
          grid
          gap-4
          items-start
          xl:grid-cols-[500px_minmax(0,1fr)]
        "
      >
        {/*============== Left ==============*/}

        <Panel>
          <PageHeader
            icon={<Play size={20} />}
            title="Motion Video"
            description="Generate motion using image & video reference"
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

            <div className="grid grid-cols-2 gap-4">
              <FormSection title="Reference Image">
                <ImageUpload file={image} onChange={setImage} />
              </FormSection>

              <FormSection title="Reference Video">
                <VideoUpload file={video} onChange={setVideo} />
              </FormSection>
            </div>

            <FormSection title="Mode">
              <ModeSelector />
            </FormSection>

            <FormSection title="Character Orientation">
              <OrientationSelector />
            </FormSection>

            <FormSection title="Motion Prompt">
              <PromptBox value={prompt} onChange={setPrompt} />
            </FormSection>

            <FormSection title="Audio">
              <SoundToggle value={soundEnabled} onChange={setSoundEnabled} />
            </FormSection>

            <TokenCard
              currentToken={currentToken}
              cost={cost}
              remainingToken={remainingToken}
            />

            <div className="flex gap-3">
              <div className="flex-1">
                <GenerateButton
                  isGenerating={isGenerating}
                  onGenerate={generate}
                />
              </div>

              <div className="w-36">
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

        {/*============== Right ==============*/}

        <PreviewPanel
          title="Motion Preview"
          icon={<Play size={18} className="text-cyan-400" />}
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
                onClick={downloadVideo}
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
