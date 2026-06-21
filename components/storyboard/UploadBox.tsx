"use client";

import { ImagePlus, Upload, X } from "lucide-react";

import { useRef, useState } from "react";

interface ProductUploadProps {
  value?: File | null;
  onChange?: (file: File | null) => void;
}

export default function ProductUpload({ value, onChange }: ProductUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string | null>(null);

  function handleSelect() {
    inputRef.current?.click();
  }

  function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    setPreview(url);

    onChange?.(file);
  }

  function handleRemove() {
    setPreview(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onChange?.(null);
  }

  return (
    <div className="space-y-2">
      {/* INPUT */}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      {/* PREVIEW */}

      {preview ? (
        <div
          className="
            relative 
            overflow-hidden
            rounded-3xl
            border
            border-slate-800
            bg-slate-900
          "
        >
          <img
            src={preview}
            alt="product"
            className="
              h-72
              w-full
              object-cover
            "
          />

          <button
            type="button"
            onClick={handleRemove}
            className="
              absolute
              right-4
              top-4
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-black/60
              backdrop-blur
              transition-all
              hover:bg-red-500
            "
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSelect}
          className="
            flex
            h-72
            w-full
            flex-col
            items-center
            justify-center
            gap-5
            rounded-3xl
            border-2
            border-dashed
            border-slate-700
            bg-slate-900
            transition-all
            duration-300
            hover:border-cyan-500
            hover:bg-slate-950
          "
        >
          <div
            className="
              flex
              h-15
              w-15
              items-center
              justify-center
              rounded-xl
              bg-cyan-500/10
            "
          >
            <Upload size={28} className="text-cyan-400" />
          </div>

          <div className="text-center">
            <h3 className="mt-2 text-lg font-medium text-white">
              Upload Product
            </h3>

            <p className="mt-2 text-xs text-slate-500">
              Upload gambar produk untuk membuat storyboard AI
            </p>
          </div>
        </button>
      )}
    </div>
  );
}
