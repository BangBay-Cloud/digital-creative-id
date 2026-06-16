"use client";

//============== Import ==============//

import { useState } from "react";

import { MODELS } from "@/constants/models";
import { PromptModelId } from "@/types/prompt-to-image";

import { imageToVideoService } from "@/services/image-to-video.service";

//============== Hook ==============//

export function useImageToVideo() {
  //============== Token ==============//

  const [currentToken, setCurrentToken] = useState(1000);

  //============== Model ==============//

  const [selectedModelId, setSelectedModelId] = useState<PromptModelId>(
    MODELS[0].id as PromptModelId,
  );

  const selectedModel =
    MODELS.find((model) => model.id === selectedModelId) ?? MODELS[0];

  //============== Reference Image ==============//

  const [referenceImages, setReferenceImages] = useState<File[]>([]);

  function addReferenceImage(file: File | null) {
    if (!file) return;

    if (referenceImages.length >= 3) return;

    setReferenceImages((prev) => [...prev, file]);
  }

  function removeReferenceImage(index: number) {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index));
  }

  //============== Prompt ==============//

  const [prompt, setPrompt] = useState("");

  //============== Duration ==============//

  const [duration, setDuration] = useState(8);

  //============== Aspect Ratio ==============//

  const [aspectRatio, setAspectRatio] = useState("9:16");

  //============== Loading ==============//

  const [isGenerating, setIsGenerating] = useState(false);

  //============== Result ==============//

  const [resultVideo, setResultVideo] = useState<string | null>(null);

  //============== Error ==============//

  const [error, setError] = useState("");

  //============== Cost ==============//

  const cost =
    duration === 5 ? 20 : duration === 8 ? 30 : duration === 10 ? 40 : 60;

  const remainingToken = currentToken - cost;

  //============== Copy Prompt ==============//

  async function copyPrompt() {
    if (!prompt.trim()) return;

    await navigator.clipboard.writeText(prompt);
  }

  //============== Download Video ==============//

  async function downloadVideo() {
    if (!resultVideo) return;

    const response = await fetch(resultVideo);

    const blob = await response.blob();

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `generated-video-${Date.now()}.mp4`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  //============== Delete Result ==============//

  function deleteResult() {
    setResultVideo(null);
  }

  //============== Generate ==============//

  async function generate() {
    if (isGenerating) return;

    if (!referenceImages.length) {
      setError("Reference image wajib diupload.");
      return;
    }

    if (!prompt.trim()) {
      setError("Prompt wajib diisi.");
      return;
    }

    if (currentToken < cost) {
      setError("Token tidak cukup.");
      return;
    }

    setError("");

    setResultVideo(null);

    setIsGenerating(true);

    try {
      const response = await imageToVideoService.generate({
        image: referenceImages[0] ?? null,

        prompt,

        duration,

        aspectRatio,
      });

      if (response.success) {
        setResultVideo(response.videoUrl);

        setCurrentToken((prev) => prev - cost);
      } else {
        setError(response.message || "Generate video gagal.");
      }
    } catch {
      setError("Terjadi kesalahan pada server.");
    } finally {
      setIsGenerating(false);
    }
  }

  //============== Reset ==============//

  function reset() {
    setReferenceImages([]);

    setPrompt("");

    setDuration(8);

    setAspectRatio("9:16");

    setResultVideo(null);

    setError("");

    setIsGenerating(false);

    setSelectedModelId(MODELS[0].id as PromptModelId);
  }

  //============== Return ==============//

  return {
    // Token

    currentToken,

    // Model

    selectedModelId,
    setSelectedModelId,
    selectedModel,

    // Reference

    referenceImages,
    addReferenceImage,
    removeReferenceImage,

    // Prompt

    prompt,
    setPrompt,

    // Setting

    duration,
    setDuration,

    aspectRatio,
    setAspectRatio,

    // Result

    resultVideo,

    error,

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
  };
}
