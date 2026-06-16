"use client";

import UploadBox from "@/components/ui/UploadBox";

import { Upload, ImagePlus } from "lucide-react";

export default function ImageUpload() {
  return (
    <UploadBox>
      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-cyan-500/10
        "
      >
        <Upload size={22} className="text-cyan-400" />
      </div>

      <div className="text-center">
        <p className="font-semibold">Upload Image</p>

        <p className="mt-1 text-xs text-slate-500">JPG • PNG • WEBP</p>
      </div>

      <div
        className="
          flex
          items-center
          gap-2
          rounded-xl
          border
          border-slate-700
          bg-slate-800
          px-4
          py-2
          text-xs
        "
      >
        <ImagePlus size={14} />
        Select Image
      </div>
    </UploadBox>
  );
}
