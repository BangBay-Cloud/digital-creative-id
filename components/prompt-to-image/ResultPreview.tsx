"use client";

import React from "react";
import { ImageIcon } from "lucide-react";

//============== UI Global Impor ==============//
import EmptyState from "@/components/ui/EmptyState";
import LoadingAnimation from "@/components/ui/LoadingAnimation";
import PreviewPanel from "@/components/ui/PreviewPanel";

//============== TypeScript Interfaces ==============//
interface ResultPreviewProps {
  title: string;
  icon: React.ReactNode;
  isGenerating: boolean;
  imageUrl: string | null;
  action?: React.ReactNode;
}

export default function ResultPreview({
  title,
  icon,
  isGenerating,
  imageUrl,
  action,
}: ResultPreviewProps) {
  // Fungsi terisolasi untuk merender konten dinamis berdasarkan state data
  const renderContent = () => {
    if (isGenerating) {
      return (
        <div className="flex min-h-155 w-full items-center justify-center overflow-hidden p-12">
          <div className="flex flex-col items-center justify-center text-center">
            <LoadingAnimation variant="orbit" />
            <h2 className="mt-8 text-2xl font-bold text-white">
              Generating Image...
            </h2>
            <p className="mt-3 max-w-110 text-sm leading-7 text-slate-500">
              AI sedang membuat gambar berdasarkan prompt dan model yang telah
              dipilih.
            </p>
          </div>
        </div>
      );
    }

    if (!imageUrl) {
      return (
        <EmptyState
          icon={<ImageIcon size={42} className="text-cyan-400" />}
          title="No Image Generated"
          description="Your generated image will appear here."
        />
      );
    }

    return (
      <div className="flex min-h-155 w-full items-center justify-center overflow-hidden p-12">
        <img
          src={imageUrl}
          alt="Generated Image"
          className="max-h-155 max-w-full rounded-2xl border border-slate-800 object-contain shadow-xl"
        />
      </div>
    );
  };

  return (
    <PreviewPanel title={title} icon={icon} action={action}>
      {renderContent()}
    </PreviewPanel>
  );
}
