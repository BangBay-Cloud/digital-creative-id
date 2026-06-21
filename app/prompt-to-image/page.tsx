"use client";

//============== UI Global Impor ==============//
import FormSection from "@/components/ui/FormSection";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import TokenCard from "@/components/ui/TokenCard";
import Panel from "@/components/ui/Panel";
import PageHeader from "@/components/ui/PageHeader";

//=========== Layout App Impor ============//
import DashboardLayout from "@/components/layout/DashboardLayout";

//====== Komponen Khusus Fitur Prompt To Image ========//
import ModelSelector from "@/components/prompt-to-image/ModelSelector";
import PromptBox from "@/components/prompt-to-image/PromptBox";
import ReferenceGallery from "@/components/prompt-to-image/ReferenceGallery";
import GenerateButton from "@/components/prompt-to-image/GenerateButton";
import ResultPreview from "@/components/prompt-to-image/ResultPreview";

//============ Kumpulan Ikon =============//
import { Upload, History, Copy, Download, Trash2 } from "lucide-react";

//============ Custom Logic Hooks =============//
import { usePromptToImage } from "@/hooks/usePromptToImage";

//============ Opsi Konstanta Rasio Gambar =============//
const ASPECT_RATIO_OPTIONS = [
  { value: "1:1", label: "Square (1:1)" },
  { value: "4:5", label: "Portrait (4:5)" },
  { value: "9:16", label: "Story (9:16)" },
  { value: "16:9", label: "Landscape (16:9)" },
];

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
      <div className="grid h-full gap-4 xl:grid-cols-[31.25rem_minmax(0,1fr)] items-start">
        {/*================ SISI KIRI (FORM PANEL INPUT) ================*/}
        <Panel>
          <PageHeader
            icon={<Upload size={20} />}
            title="Prompt To Image"
            description="Generate image using AI model"
          />

          <div className="flex-1 space-y-5 overflow-y-auto p-5">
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
                onChange={(e) => setNegativePrompt(e.target.value)}
                placeholder="What should not appear..."
              />
            </FormSection>

            <FormSection title="Aspect Ratio">
              <Select
                value={aspectRatio}
                onChange={setAspectRatio}
                options={ASPECT_RATIO_OPTIONS}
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
                  className="h-full w-full border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                >
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </Panel>

        {/*================ SISI KANAN (PREVIEW PANEL OUTPUT) ================*/}
        <ResultPreview
          title="Result Preview"
          icon={<History size={18} className="text-cyan-400" />}
          isGenerating={isGenerating}
          imageUrl={resultImage}
          action={
            <div className="flex gap-2">
              <Button
                onClick={copyPrompt}
                className="h-12 w-12 border-slate-700 bg-slate-900 p-0 hover:border-cyan-500"
                title="Copy Prompt"
              >
                <Copy size={18} />
              </Button>
              <Button
                onClick={downloadImage}
                className="h-12 w-12 border-slate-700 bg-slate-900 p-0 hover:border-cyan-500"
                title="Download Image"
              >
                <Download size={18} />
              </Button>
              <Button
                onClick={deleteResult}
                className="h-12 w-12 border-red-500/20 bg-red-500/10 p-0 text-red-400 hover:bg-red-500/20"
                title="Delete Result"
              >
                <Trash2 size={18} />
              </Button>
            </div>
          }
        />
      </div>
    </DashboardLayout>
  );
}
