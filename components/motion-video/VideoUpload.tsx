"use client";

//============== Import ==============//

import { useEffect, useState } from "react";

import { Film, Upload, X } from "lucide-react";

//============== Types ==============//

interface VideoUploadProps {
  file: File | null;
  onChange: (file: File | null) => void;
}

//============== Component ==============//

export default function VideoUpload({ file, onChange }: VideoUploadProps) {
  //============== Preview ==============//

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");

      return;
    }

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  //============== Render ==============//

  return (
    <label
      className="
        relative
        flex
        h-40
        w-full
        cursor-pointer
        overflow-hidden
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        transition-all
        duration-300
        hover:border-cyan-500
      "
    >
      {preview ? (
        <>
          {/* REMOVE */}

          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();

              event.stopPropagation();

              onChange(null);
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
            <X size={16} />
          </button>

          {/* VIDEO */}

          <div
            className="
              absolute
              inset-0
              flex
              items-center
              justify-center
              bg-slate-950
              p-2
            "
          >
            <video
              muted
              loop
              autoPlay
              playsInline
              className="
                rounded-md
                h-37
                w-auto
                object-contain
              "
            >
              <source src={preview} />
            </video>
          </div>

          {/* OVERLAY */}

          <div
            className="
              pointer-events-none
              absolute
              inset-x-0
              bottom-0
              h-16
              bg-linear-to-t
              from-black/60
              to-transparent
            "
          />
        </>
      ) : (
        <div
          className="
            flex
            h-full
            w-full
            flex-col
            items-center
            justify-center
            gap-4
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
            <Upload size={22} className="text-cyan-400" />
          </div>

          <div className="text-center">
            <p className="text-lg font-semibold text-white">Upload Video</p>
          </div>
        </div>
      )}

      <input
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      />
    </label>
  );
}
