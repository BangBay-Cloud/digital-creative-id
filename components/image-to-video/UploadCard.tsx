"use client";

//============== Import ==============//

import Image from "next/image";
import { ImagePlus, X } from "lucide-react";

//============== Types ==============//

interface UploadCardProps {
  referenceImages: File[];
  addReferenceImage: (file: File | null) => void;
  removeReferenceImage: (index: number) => void;
}

//============== Component ==============//

export default function UploadCard({
  referenceImages,
  addReferenceImage,
  removeReferenceImage,
}: UploadCardProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Reference Image
        </p>

        <span className="text-xs text-slate-500">
          {referenceImages.length} / 3
        </span>
      </div>

      <div className="flex items-start gap-2">
        {referenceImages.map((file, index) => (
          <div key={index} className="flex-1">
            <div
              className="
                relative
                flex
                h-40
                w-full
                items-center
                justify-center
                overflow-hidden
                rounded-lg
                border
                border-slate-800
                bg-slate-900
              "
            >
              <div
                className="
                  flex
                  h-full
                  w-full
                  items-center
                  justify-center
                  p-1.5
                "
              >
                <div
                  className="
                    h-full
                    w-full
                    overflow-hidden
                    rounded-md
                  "
                >
                  <Image
                    src={URL.createObjectURL(file)}
                    alt="Reference"
                    width={500}
                    height={500}
                    unoptimized
                    className="
                      h-full
                      w-full
                      rounded-md
                      object-cover
                    "
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => removeReferenceImage(index)}
                className="
                  absolute
                  right-2
                  top-2
                  flex
                  h-5
                  w-5
                  items-center
                  justify-center
                  rounded-full
                  bg-black/70
                  text-white
                  transition-colors
                  hover:bg-red-500/80
                "
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}

        {referenceImages.length < 3 && (
          <div className="w-46.5">
            <label
              className="
                relative
                flex
                h-40
                w-full
                cursor-pointer
                items-center
                justify-center
                overflow-hidden
                rounded-lg
                border
                border-slate-800
                bg-slate-900
                transition-colors
                hover:border-cyan-500
              "
            >
              <div
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                "
              >
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-cyan-500/10
                  "
                >
                  <ImagePlus size={20} className="text-cyan-400" />
                </div>

                <p className="mt-3 text-xs font-medium text-white">Tambah</p>
              </div>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => addReferenceImage(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
