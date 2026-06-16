"use client";

//============== Import ==============//

import { Play, RefreshCw } from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import Panel from "@/components/ui/Panel";
import PreviewPanel from "@/components/ui/PreviewPanel";
import PageHeader from "@/components/ui/PageHeader";
import FormSection from "@/components/ui/FormSection";
import TokenCard from "@/components/ui/TokenCard";
import Button from "@/components/ui/Button";

import ModelSelector from "@/components/motion-video/ModelSelector";
import ImageUpload from "@/components/motion-video/ImageUpload";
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

    isGenerating,
    generate,

    result,
    prompt,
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
              pb-32
            "
          >
            <FormSection title="AI Model">
              <ModelSelector />
            </FormSection>

            <div className="grid grid-cols-2 gap-4">
              <FormSection title="Reference Image">
                <ImageUpload />
              </FormSection>

              <FormSection title="Reference Video">
                <VideoUpload />
              </FormSection>
            </div>

            <FormSection title="Mode">
              <ModeSelector />
            </FormSection>

            <FormSection title="Character Orientation">
              <OrientationSelector />
            </FormSection>

            <FormSection title="Motion Prompt">
              <PromptBox />
            </FormSection>

            <FormSection title="Audio">
              <SoundToggle />
            </FormSection>

            <TokenCard
              currentToken={currentToken}
              cost={cost}
              remainingToken={remainingToken}
            />

            <GenerateButton isGenerating={isGenerating} onGenerate={generate} />
          </div>
        </Panel>

        {/*============== Right ==============*/}

        <PreviewPanel
          title="Motion Preview"
          icon={<Play size={18} className="text-cyan-400" />}
          action={
            <Button
              icon={<RefreshCw size={15} />}
              className="
                border-0
                bg-transparent
                px-0
                py-0
                text-slate-400
                hover:border-transparent
                hover:text-white
              "
            >
              Refresh
            </Button>
          }
        >
          <ResultPreview
            isGenerating={isGenerating}
            videoUrl={result}
            prompt={prompt}
          />
        </PreviewPanel>
      </div>
    </DashboardLayout>
  );
}
