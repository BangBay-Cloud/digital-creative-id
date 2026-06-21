"use client";

//============== Import ==============//

import { useState } from "react";

import { toast } from "sonner";

import { MODELS } from "@/constants/models";
import { ModelId } from "@/types/model";

import { imageToVideoService } from "@/services/image-to-video.service";

//============== Hook ==============//

export function useImageToVideo() {
  //============== Token ==============//

  const [currentToken, setCurrentToken] = useState(1000);

  //============== Model ==============//

  const [selectedModelId, setSelectedModelId] = useState<ModelId>(MODELS[0].id);

  const selectedModel =
    MODELS.find((model) => model.id === selectedModelId) ?? MODELS[0];

  //============== Reference Image ==============//

  const [referenceImages, setReferenceImages] = useState<File[]>([]);

  function addReferenceImage(file: File | null) {
    if (!file) return;

    if (referenceImages.length >= 3) {
      toast.warning("Maximum 3 reference images");

      return;
    }

    setReferenceImages((prev) => [...prev, file]);

    toast.success("Reference image added");
  }

  function removeReferenceImage(index: number) {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index));

    toast.success("Reference image removed");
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
    if (!prompt.trim()) {
      toast.warning("Prompt is required");

      return;
    }

    await navigator.clipboard.writeText(prompt);

    toast.success("Prompt copied successfully");
  }

  //============== Download Video ==============//

  async function downloadVideo() {
    if (!resultVideo) {
      toast.warning("No video available");

      return;
    }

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

    toast.success("Video downloaded");
  }

  //============== Delete Result ==============//

  function deleteResult() {
    setResultVideo(null);

    toast.success("Result deleted");
  }

  //============== Generate ==============//

  async function generate() {
    if (isGenerating) {
      return;
    }

    if (!referenceImages.length) {
      setError("Reference image wajib diupload.");

      toast.warning("Reference image is required");

      return;
    }

    if (!prompt.trim()) {
      setError("Prompt wajib diisi.");

      toast.warning("Prompt is required");

      return;
    }

    if (currentToken < cost) {
      setError("Token tidak cukup.");

      toast.error("Insufficient token");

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

        toast.success("Video generated successfully");
      } else {
        setError(response.message || "Generate video gagal.");

        toast.error("Generate video failed");
      }
    } catch {
      setError("Terjadi kesalahan pada server.");

      toast.error("Server error");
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

    setSelectedModelId(MODELS[0].id);

    toast.success("Reset completed");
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
