"use client";

import { useMemo, useState } from "react";

export function useMotionVideo() {
  const [model, setModel] = useState("kling-3-motion");

  const [image, setImage] = useState<File | null>(null);

  const [video, setVideo] = useState<File | null>(null);

  const [prompt, setPrompt] = useState("");

  const [isGenerating, setIsGenerating] = useState(false);

  const [result, setResult] = useState<string | null>(null);

  const currentToken = 100;

  const cost = 30;

  const remainingToken = useMemo(() => {
    return currentToken - cost;
  }, [currentToken, cost]);

  async function generate() {
    setIsGenerating(true);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    setResult(null);

    setIsGenerating(false);
  }

  return {
    model,
    setModel,

    image,
    setImage,

    video,
    setVideo,

    prompt,
    setPrompt,

    result,
    setResult,

    currentToken,
    cost,
    remainingToken,

    isGenerating,

    generate,
  };
}
