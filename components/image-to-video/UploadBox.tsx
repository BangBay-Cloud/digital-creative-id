"use client";

//============== Import ==============//

import Image from "next/image";
import { ImagePlus, X } from "lucide-react";

//============== Types ==============//

interface UploadBoxProps {
  file: File | null;
  onChange: (file: File | null) => void;
  onRemove?: () => void;
}

//============== Component ==============//

export default function UploadBox({
  file,
  onChange,
  onRemove,
}: UploadBoxProps) {
  const preview = file ? URL.createObjectURL(file) : null;

  return (
    <div
      className="
        w-[40%]
      "
    >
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
          rounded-xl
          border
          border-slate-800
          bg-slate-900
          transition-all
          hover:border-cyan-500
        "
      >
        {preview ? (
          <>
            <div
              className="
                flex
                h-full
                w-full
                items-center
                justify-center
                p-2
              "
            >
              <div
                className="
                  overflow-hidden
                  rounded-md
                "
              >
                <Image
                  src={preview}
                  alt="Reference"
                  width={500}
                  height={500}
                  unoptimized
                  className="
                    h-37
                    w-auto
                    object-contain
                  "
                />
              </div>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                onRemove?.();
              }}
              className="
                absolute
                right-2
                top-2
                z-10
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                bg-black/70
                text-white
                transition-all
                hover:bg-red-500
              "
            >
              <X size={15} />
            </button>
          </>
        ) : (
          <>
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
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-cyan-500/10
                "
              >
                <ImagePlus size={20} className="text-cyan-400" />
              </div>

              <p className="mt-2 text-lg font-medium text-white">
                Upload Video
              </p>
            </div>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => onChange(event.target.files?.[0] ?? null)}
            />
          </>
        )}
      </label>
    </div>
  );
}
