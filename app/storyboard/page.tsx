"use client";

import TokenCard from "@/components/ui/TokenCard";
import PageHeader from "@/components/ui/PageHeader";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import PreviewPanel from "@/components/ui/PreviewPanel";
import FormSection from "@/components/ui/FormSection";

import DashboardLayout from "@/components/layout/DashboardLayout";
import ProductUpload from "@/components/storyboard/ProductUpload";
import ProductInfo from "@/components/storyboard/ProductInfo";
import PlatformSelector from "@/components/storyboard/PlatformSelector";
import DurationSelector from "@/components/storyboard/DurationSelector";
import StyleSelector from "@/components/storyboard/StyleSelector";
import GenerateButton from "@/components/storyboard/GenerateButton";
import StoryboardPreview from "@/components/storyboard/StoryboardPreview";

import { Clapperboard, RefreshCw } from "lucide-react";

import { useStoryboard } from "@/hooks/useStoryboard";

export default function StoryboardPage() {
  const {
    currentToken,

    productImage,
    setProductImage,

    productName,
    setProductName,

    platform,
    setPlatform,

    duration,
    setDuration,

    style,
    setStyle,

    storyboard,

    isGenerating,

    cost,

    remainingToken,

    generate,
  } = useStoryboard();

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
        {/* LEFT */}

        <Panel>
          {/* HEADER */}

          <PageHeader
            icon={<Clapperboard size={20} />}
            title="Storyboard"
            description="Create storyboard using AI"
          />

          {/* CONTENT */}

          <div
            className="
              flex-1
              space-y-5
              overflow-y-auto
              p-5
            "
          >
            <FormSection title="Product Image">
              <ProductUpload value={productImage} onChange={setProductImage} />
            </FormSection>

            <FormSection title="Product Information">
              <ProductInfo
                productName={productName}
                onProductNameChange={setProductName}
              />
            </FormSection>

            <FormSection title="Platform">
              <PlatformSelector value={platform} onChange={setPlatform} />
            </FormSection>

            <FormSection title="Duration">
              <DurationSelector value={duration} onChange={setDuration} />
            </FormSection>

            <FormSection title="Style">
              <StyleSelector value={style} onChange={setStyle} />
            </FormSection>

            {/* TOKEN */}

            <TokenCard
              currentToken={currentToken}
              cost={cost}
              remainingToken={remainingToken}
            />

            <GenerateButton
              cost={cost}
              isGenerating={isGenerating}
              onGenerate={generate}
            />
          </div>
        </Panel>

        {/* RIGHT */}

        <PreviewPanel
          title="Storyboard Preview"
          icon={<Clapperboard size={18} className="text-cyan-400" />}
          action={
            <Button
              icon={<RefreshCw size={16} />}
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
          <StoryboardPreview
            isGenerating={isGenerating}
            storyboard={storyboard}
          />
        </PreviewPanel>
      </div>
    </DashboardLayout>
  );
}
