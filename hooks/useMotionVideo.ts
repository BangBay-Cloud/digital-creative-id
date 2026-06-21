"use client";

//============== Import ==============//

import { useMemo, useState } from "react";

import { toast } from "sonner";

import { MODELS } from "@/constants/models";
import { ModelId } from "@/types/model";

//============== Hook ==============//

export function useMotionVideo() {
  //============== Token ==============//

  const [currentToken] = useState(100);

  //============== Model ==============//

  const [selectedModelId, setSelectedModelId] = useState<ModelId>(MODELS[0].id);

  const selectedModel =
    MODELS.find((model) => model.id === selectedModelId) ?? MODELS[0];

  //============== Reference ==============//

  const [image, setImage] = useState<File | null>(null);

  const [video, setVideo] = useState<File | null>(null);

  //============== Prompt ==============//

  const [prompt, setPrompt] = useState("");

  //============== Setting ==============//

  const [soundEnabled, setSoundEnabled] = useState(true);

  //============== Loading ==============//

  const [isGenerating, setIsGenerating] = useState(false);

  //============== Result ==============//

  const [resultVideo, setResultVideo] = useState<string | null>(null);

  //============== Error ==============//

  const [error, setError] = useState("");

  //============== Cost ==============//

  const cost = selectedModel.cost;

  const remainingToken = useMemo(() => {
    return currentToken - cost;
  }, [currentToken, cost]);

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

    link.download = `motion-video-${Date.now()}.mp4`;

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

  //============== Reset ==============//

  function reset() {
    setImage(null);

    setVideo(null);

    setPrompt("");

    setSoundEnabled(true);

    setResultVideo(null);

    setError("");

    setIsGenerating(false);

    setSelectedModelId(MODELS[0].id);

    toast.success("Reset completed");
  }

  //============== Generate ==============//

  async function generate() {
    if (isGenerating) return;

    if (!image) {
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

    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Dummy Result

    setResultVideo(
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    );

    toast.success("Motion generated successfully");

    setIsGenerating(false);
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

    image,
    setImage,

    video,
    setVideo,

    // Prompt

    prompt,
    setPrompt,

    // Setting

    soundEnabled,
    setSoundEnabled,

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
