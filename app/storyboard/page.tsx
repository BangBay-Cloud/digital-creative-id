"use client";

//============== Import ==============//

import TokenCard from "@/components/ui/TokenCard";
import PageHeader from "@/components/ui/PageHeader";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import PreviewPanel from "@/components/ui/PreviewPanel";
import FormSection from "@/components/ui/FormSection";

import DashboardLayout from "@/components/layout/DashboardLayout";

import ProductUpload from "@/components/storyboard/UploadBox";
import ProductInfo from "@/components/storyboard/ProductInfo";
import PlatformSelector from "@/components/storyboard/PlatformSelector";
import DurationSelector from "@/components/storyboard/DurationSelector";
import StyleSelector from "@/components/storyboard/StyleSelector";
import GenerateButton from "@/components/storyboard/GenerateButton";
import StoryboardPreview from "@/components/storyboard/ResultPreview";

import { Clapperboard, Copy, Download, RefreshCw, Trash2 } from "lucide-react";

import { useStoryboard } from "@/hooks/useStoryboard";

//============== Component ==============//

export default function StoryboardPage() {
  const {
    currentToken,

    productImage,
    setProductImage,

    productName,
    setProductName,

    productCategory,
    setProductCategory,

    productDescription,
    setProductDescription,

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
    reset,

    copyStoryboard,
    downloadStoryboard,
    deleteStoryboard,
  } = useStoryboard();

  return (
    <DashboardLayout>
      <div
        className="
          grid
          h-full
          gap-4
          items-start
          xl:grid-cols-[500px_minmax(0,1fr)]
        "
      >
        {/*============== LEFT ==============*/}

        <Panel>
          <PageHeader
            icon={<Clapperboard size={20} />}
            title="Storyboard"
            description="Create storyboard using AI"
          />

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
                productCategory={productCategory}
                productDescription={productDescription}
                onProductNameChange={setProductName}
                onProductCategoryChange={setProductCategory}
                onProductDescriptionChange={setProductDescription}
              />
            </FormSection>

            <FormSection title="Select Platform">
              <PlatformSelector value={platform} onChange={setPlatform} />
            </FormSection>

            <FormSection title="Story Duration">
              <DurationSelector value={duration} onChange={setDuration} />
            </FormSection>

            <FormSection title="Story Style">
              <StyleSelector value={style} onChange={setStyle} />
            </FormSection>

            <TokenCard
              currentToken={currentToken}
              cost={cost}
              remainingToken={remainingToken}
            />

            <div className="flex gap-3">
              <div className="flex-1">
                <GenerateButton
                  cost={cost}
                  isGenerating={isGenerating}
                  onGenerate={generate}
                />
              </div>

              <Button
                onClick={reset}
                icon={<RefreshCw size={18} />}
                className="
                    h-14
                    w-28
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
        </Panel>

        {/*============== RIGHT ==============*/}

        <PreviewPanel
          title="Storyboard Preview"
          icon={<Clapperboard size={18} className="text-cyan-400" />}
          action={
            <div className="flex gap-2">
              <Button
                onClick={copyStoryboard}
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
                onClick={downloadStoryboard}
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
                onClick={deleteStoryboard}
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
          <StoryboardPreview
            isGenerating={isGenerating}
            storyboard={storyboard}
          />
        </PreviewPanel>
      </div>
    </DashboardLayout>
  );
}
