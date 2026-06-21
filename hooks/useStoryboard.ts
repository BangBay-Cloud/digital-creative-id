"use client";

//============== Import ==============//

import { useState } from "react";

import { toast } from "sonner";

import { StoryboardProject, StoryboardScene } from "@/types/storyboard";

//============== Hook ==============//

export function useStoryboard() {
  //============== Token ==============//

  const [currentToken, setCurrentToken] = useState(1000);

  //============== Product ==============//

  const [productImage, setProductImage] = useState<File | null>(null);

  const [productName, setProductName] = useState("");

  const [productCategory, setProductCategory] = useState("fashion");

  const [productDescription, setProductDescription] = useState("");

  //============== Platform ==============//

  const [platform, setPlatform] = useState("tiktok");

  //============== Duration ==============//

  const [duration, setDuration] = useState(15);

  //============== Style ==============//

  const [style, setStyle] = useState("ugc");

  //============== Result ==============//

  const [storyboard, setStoryboard] = useState<StoryboardProject | null>(null);

  //============== Loading ==============//

  const [isGenerating, setIsGenerating] = useState(false);

  //============== Error ==============//

  const [error, setError] = useState("");

  //============== Cost ==============//

  const cost = duration === 15 ? 10 : duration === 30 ? 20 : 35;

  const remainingToken = currentToken - cost;

  //============== Style Preset ==============//

  function getStylePreset() {
    switch (style) {
      case "affiliate":
        return {
          voice: "Sales Female",
          motion: "Fast Selling Motion",
          hook: "Diskon besar hari ini!",
        };

      case "cinematic":
        return {
          voice: "Premium Female",
          motion: "Cinematic Camera Move",
          hook: "Sebuah pengalaman yang berbeda.",
        };

      case "viral":
        return {
          voice: "Energetic Female",
          motion: "Fast Dynamic Motion",
          hook: "Tunggu dulu, ini viral banget!",
        };

      default:
        return {
          voice: "Female UGC",
          motion: "Natural Motion",
          hook: "Aku baru nemu produk ini.",
        };
    }
  }

  //============== Platform Preset ==============//

  function getPlatformPreset() {
    switch (platform) {
      case "shopee":
        return {
          cta: "CHECKOUT SEKARANG",
          camera: "Product Focus",
        };

      case "instagram":
        return {
          cta: "Lihat Selengkapnya",
          camera: "Aesthetic Shot",
        };

      case "youtube":
        return {
          cta: "Klik Link Deskripsi",
          camera: "Storytelling Shot",
        };

      default:
        return {
          cta: "BELI SEKARANG",
          camera: "Close Up",
        };
    }
  }
  //============== Category Preset ==============//

  function getCategoryPreset() {
    switch (productCategory) {
      case "beauty":
        return {
          character: "Female Beauty Creator",
          outfit: "Beauty Influencer Outfit",
          environment: "Beauty Studio",
          benefit: "Menampilkan perubahan hasil penggunaan produk.",
        };

      case "electronics":
        return {
          character: "Tech Reviewer",
          outfit: "Casual Tech Outfit",
          environment: "Modern Desk Setup",
          benefit: "Menampilkan fitur dan keunggulan teknologi.",
        };

      case "food":
        return {
          character: "Food Creator",
          outfit: "Casual Kitchen Outfit",
          environment: "Modern Kitchen",
          benefit: "Menampilkan rasa dan pengalaman konsumsi.",
        };

      case "health":
        return {
          character: "Healthy Lifestyle Creator",
          outfit: "Sport Casual",
          environment: "Healthy Lifestyle Room",
          benefit: "Menampilkan manfaat kesehatan produk.",
        };

      case "home":
        return {
          character: "Home Living Creator",
          outfit: "Home Casual Outfit",
          environment: "Minimalist Home",
          benefit: "Menampilkan fungsi produk dalam kehidupan sehari-hari.",
        };

      default:
        return {
          character: "Fashion Creator",
          outfit: "Fashion Casual Outfit",
          environment: "Modern Bedroom",
          benefit: "Menampilkan kenyamanan dan tampilan produk.",
        };
    }
  }

  //============== Scene Builder ==============//

  function buildScenes(): StoryboardScene[] {
    const stylePreset = getStylePreset();

    const platformPreset = getPlatformPreset();

    const categoryPreset = getCategoryPreset();

    if (duration === 15) {
      return [
        {
          id: 1,
          title: "Hook",
          duration: "0-3s",

          visual: stylePreset.hook,

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: platformPreset.camera,

          motion: stylePreset.motion,

          dialog: stylePreset.hook,

          voice: stylePreset.voice,
        },

        {
          id: 2,
          title: "Product Benefit",
          duration: "3-8s",

          visual: categoryPreset.benefit,

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Medium Shot",

          motion: "Slow Pan",

          dialog: productDescription || "Menampilkan manfaat utama produk.",

          voice: stylePreset.voice,
        },

        {
          id: 3,
          title: "CTA",
          duration: "8-15s",

          visual: "Produk tampil bersama promo dan harga.",

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Static",

          motion: "Zoom In",

          dialog: "Jangan sampai kehabisan promo hari ini.",

          voice: stylePreset.voice,

          cta: platformPreset.cta,
        },
      ];
    }

    if (duration === 30) {
      return [
        {
          id: 1,
          title: "Hook",
          duration: "0-3s",

          visual: stylePreset.hook,

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: platformPreset.camera,

          motion: stylePreset.motion,

          dialog: stylePreset.hook,

          voice: stylePreset.voice,
        },

        {
          id: 2,
          title: "Problem",
          duration: "3-8s",

          visual: "Menjelaskan masalah yang dialami target market.",

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Medium Shot",

          motion: "Handheld",

          dialog: "Aku dulu mengalami masalah yang sama.",

          voice: stylePreset.voice,
        },
        {
          id: 3,
          title: "Product Introduction",
          duration: "8-13s",

          visual: `Perkenalkan ${productName || "produk"} dan tampilkan detail utamanya.`,

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Product Shot",

          motion: "Rotate Product",

          dialog: productDescription || "Perkenalkan manfaat utama produk.",

          voice: stylePreset.voice,
        },

        {
          id: 4,
          title: "Key Benefit",
          duration: "13-20s",

          visual: categoryPreset.benefit,

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Medium Close Up",

          motion: "Slow Pan",

          dialog: "Ini alasan kenapa aku suka produk ini.",

          voice: stylePreset.voice,
        },

        {
          id: 5,
          title: "Result",
          duration: "20-26s",

          visual: "Menampilkan hasil penggunaan produk.",

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Before After Shot",

          motion: "Crossfade",

          dialog: "Hasilnya langsung terasa setelah digunakan.",

          voice: stylePreset.voice,
        },

        {
          id: 6,
          title: "CTA",
          duration: "26-30s",

          visual: "Produk, promo, dan harga tampil penuh.",

          character: categoryPreset.character,

          outfit: categoryPreset.outfit,

          environment: categoryPreset.environment,

          camera: "Static",

          motion: "Zoom In",

          dialog: "Yuk langsung checkout sekarang.",

          voice: stylePreset.voice,

          cta: platformPreset.cta,
        },
      ];
    }

    return [
      {
        id: 1,
        title: "Hook",

        duration: "0-5s",

        visual: stylePreset.hook,

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: platformPreset.camera,

        motion: stylePreset.motion,

        dialog: stylePreset.hook,

        voice: stylePreset.voice,
      },

      {
        id: 2,
        title: "Problem",

        duration: "5-12s",

        visual: "Masalah utama target market.",

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: "Medium Shot",

        motion: "Handheld",

        dialog: "Aku pernah mengalami masalah yang sama.",

        voice: stylePreset.voice,
      },

      {
        id: 3,
        title: "Product Intro",

        duration: "12-20s",

        visual: `Perkenalkan ${productName || "produk"} secara detail.`,

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: "Product Shot",

        motion: "Rotate Product",

        dialog: productDescription || "Perkenalkan manfaat produk.",

        voice: stylePreset.voice,
      },

      {
        id: 4,
        title: "Feature 1",

        duration: "20-30s",

        visual: "Menampilkan fitur utama pertama.",

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: "Macro",

        motion: "Slow Pan",

        dialog: "Ini fitur yang paling menarik.",

        voice: stylePreset.voice,
      },

      {
        id: 5,
        title: "Feature 2",

        duration: "30-40s",

        visual: "Menampilkan fitur utama kedua.",

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: "Macro",

        motion: "Slide",

        dialog: "Masih ada keunggulan lainnya juga.",

        voice: stylePreset.voice,
      },

      {
        id: 6,
        title: "Social Proof",

        duration: "40-50s",

        visual: "Menampilkan testimoni dan hasil penggunaan.",

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: "Medium Shot",

        motion: "Dolly In",

        dialog: "Banyak pengguna sudah merasakan manfaatnya.",

        voice: stylePreset.voice,
      },

      {
        id: 7,
        title: "CTA",

        duration: "50-60s",

        visual: "Promo, harga, dan produk tampil penuh.",

        character: categoryPreset.character,

        outfit: categoryPreset.outfit,

        environment: categoryPreset.environment,

        camera: "Static",

        motion: "Zoom In",

        dialog: "Jangan lewatkan promonya hari ini.",

        voice: stylePreset.voice,

        cta: platformPreset.cta,
      },
    ];
  }

  //============== Generate ==============//

  async function generate() {
    if (isGenerating) return;

    if (currentToken < cost) {
      setError("Token tidak cukup.");

      toast.error("Insufficient token");

      return;
    }

    setError("");

    setIsGenerating(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2500));

      const scenes = buildScenes();

      setStoryboard({
        productName: productName || "Untitled Product",

        category: productCategory,

        platform,

        style,

        totalDuration: duration,

        description: productDescription,

        scenes,
      });

      setCurrentToken((prev) => prev - cost);

      toast.success("Storyboard generated successfully");
    } catch {
      setError("Gagal membuat storyboard.");

      toast.error("Generate storyboard failed");
    } finally {
      setIsGenerating(false);
    }
  }

  //============== Copy ==============//

  async function copyStoryboard() {
    if (!storyboard) {
      toast.error("No storyboard available");

      return;
    }

    await navigator.clipboard.writeText(JSON.stringify(storyboard, null, 2));

    toast.success("Storyboard copied");
  }

  //============== Download ==============//

  async function downloadStoryboard() {
    if (!storyboard) {
      toast.error("No storyboard available");

      return;
    }

    const blob = new Blob([JSON.stringify(storyboard, null, 2)], {
      type: "application/json;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `storyboard-${Date.now()}.json`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    toast.success("Storyboard downloaded");
  }

  //============== Delete ==============//

  function deleteStoryboard() {
    setStoryboard(null);

    toast.success("Storyboard deleted");
  }

  //============== Reset ==============//

  function reset() {
    setProductImage(null);

    setProductName("");

    setProductCategory("fashion");

    setProductDescription("");

    setPlatform("tiktok");

    setDuration(15);

    setStyle("ugc");

    setStoryboard(null);

    setError("");

    toast.success("Reset completed");
  }

  //============== Copy / Download / Delete / Reset ==============//
  // Gunakan implementasi yang sudah ada sebelumnya
  // tanpa perubahan.

  return {
    currentToken,

    cost,

    remainingToken,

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

    error,

    generate,

    reset,

    copyStoryboard,

    downloadStoryboard,

    deleteStoryboard,
  };
}
