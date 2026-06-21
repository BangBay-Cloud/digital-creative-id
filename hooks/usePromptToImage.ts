"use client";

//============== Import ==============//

import { useState } from "react";
import { toast } from "sonner";
import { MODELS } from "@/constants/models";
import { ModelId } from "@/types/model";

//============== Hook ==============//

export function usePromptToImage() {
  //============== Token ==============//

  const currentToken = 100;

  //============== Loading ==============//

  const [isGenerating, setIsGenerating] = useState(false);

  //============== Result ==============//

  const [resultImage, setResultImage] = useState<string | null>(null);

  //============== Prompt ==============//

  const [prompt, setPrompt] = useState("");

  //============== Negative Prompt ==============//

  const [negativePrompt, setNegativePrompt] = useState("");

  //============== Aspect Ratio ==============//

  const [aspectRatio, setAspectRatio] = useState("1:1");

  //============== Reference Images ==============//

  const [referenceImages, setReferenceImages] = useState<File[]>([]);

  function addReferenceImage(file: File | null) {
    if (!file) return;

    if (referenceImages.length >= 3) return;

    setReferenceImages((prev) => [...prev, file]);
  }

  function removeReferenceImage(index: number) {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index));
  }

  //============== Model ==============//

  const [selectedModelId, setSelectedModelId] = useState<ModelId>(MODELS[0].id);

  const selectedModel =
    MODELS.find((model) => model.id === selectedModelId) || MODELS[0];

  //============== Cost ==============//

  const cost = selectedModel.cost;

  const remainingToken = currentToken - cost;

  //============== Reset ==============//

  function reset() {
    setPrompt("");

    setNegativePrompt("");

    setAspectRatio("1:1");

    setReferenceImages([]);

    setSelectedModelId("nano-banana-v1");

    setResultImage(null);

    setIsGenerating(false);

    toast.success("Reset completed");
  }

  //============== Delete Result ==============//

  function deleteResult() {
    setResultImage(null);

    toast.success("Result deleted");
  }

  //============== Copy Prompt ==============//

  async function copyPrompt() {
    if (!prompt.trim()) {
      toast.warning("Prompt is required");

      return;
    }

    await navigator.clipboard.writeText(prompt);

    toast.success("Prompt copied successfully");
  }

  //============== Download Image ==============//

  async function downloadImage() {
    if (!resultImage) {
      toast.warning("No image available");

      return;
    }

    const response = await fetch(resultImage);

    const blob = await response.blob();

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `generated-image-${Date.now()}.png`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    toast.success("Image downloaded");
  }

  //============== Generate ==============//

  async function generate() {
    if (currentToken < cost) {
      toast.error("Insufficient token");

      return;
    }

    if (!prompt.trim()) {
      toast.warning("Prompt is required");

      return;
    }

    setIsGenerating(true);

    setResultImage(null);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log({
      model: selectedModel.name,
      prompt,
      negativePrompt,
      aspectRatio,
      referenceImages,
      cost,
    });

    setResultImage("https://placehold.co/1020x1020/png");

    setIsGenerating(false);

    toast.success("Image generated successfully");
  }

  //============== Return ==============//

  return {
    // Prompt

    prompt,
    setPrompt,

    // Negative Prompt

    negativePrompt,
    setNegativePrompt,

    // Aspect Ratio

    aspectRatio,
    setAspectRatio,

    // Reference

    referenceImages,
    addReferenceImage,
    removeReferenceImage,

    // Result

    resultImage,

    // Token

    currentToken,

    // Model

    selectedModelId,
    setSelectedModelId,
    selectedModel,

    // Cost

    cost,
    remainingToken,

    // Loading

    isGenerating,

    // Action

    generate,

    reset,

    copyPrompt,

    downloadImage,

    deleteResult,
  };
}
