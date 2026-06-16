"use client";

import { useState } from "react";

export function useStoryboard() {
  // Token

  const [currentToken, setCurrentToken] =
    useState(1000);

  // Product

  const [productImage, setProductImage] =
    useState<File | null>(null);

  const [productName, setProductName] =
    useState("");

  // Platform

  const [platform, setPlatform] =
    useState("tiktok");

  // Duration

  const [duration, setDuration] =
    useState(15);

  // Style

  const [style, setStyle] =
    useState("ugc");

  // Result

  const [storyboard, setStoryboard] =
    useState("");

  // Loading

  const [isGenerating, setIsGenerating] =
    useState(false);

  // Error

  const [error, setError] =
    useState("");

  // Cost

  const cost =
    duration === 15
      ? 10
      : duration === 30
      ? 20
      : 35;

  const remainingToken =
    currentToken - cost;

  async function generate() {
    if (isGenerating) return;

    if (currentToken < cost) {
      setError("Token tidak cukup.");
      return;
    }

    setError("");

    setIsGenerating(true);

    try {
      // Simulasi AI Request

      await new Promise((resolve) =>
        setTimeout(resolve, 2500)
      );

      setStoryboard(`
# Scene 1
Hook produk dengan close up dan ekspresi terkejut.

# Scene 2
Talent mencoba produk sambil menjelaskan manfaat utama.

# Scene 3
Perlihatkan detail produk dan hasil penggunaan.

# Scene 4
Call To Action:
"Beli sekarang sebelum promo habis!"
      `);

      setCurrentToken(
        (prev) => prev - cost
      );
    } catch {
      setError(
        "Gagal membuat storyboard."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function reset() {
    setProductImage(null);

    setProductName("");

    setPlatform("tiktok");

    setDuration(15);

    setStyle("ugc");

    setStoryboard("");

    setError("");
  }

  return {
    // Token

    currentToken,

    cost,

    remainingToken,

    // Product

    productImage,
    setProductImage,

    productName,
    setProductName,

    // Platform

    platform,
    setPlatform,

    // Duration

    duration,
    setDuration,

    // Style

    style,
    setStyle,

    // Result

    storyboard,

    // Status

    isGenerating,

    error,

    // Action

    generate,

    reset,
  };
}