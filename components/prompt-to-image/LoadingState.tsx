"use client";

//============== Import ==============//

import { ImageIcon } from "lucide-react";

import LoadingAnimation from "@/components/ui/LoadingAnimation";

//============== Component ==============//

export default function LoadingState() {
  return (
    <div
      className="
        flex
        h-full
        min-h-130
        flex-col
        items-center 
        justify-center
        text-center
      "
    >
      {/*============== Animation ==============*/}

      <LoadingAnimation variant="orbit" />

      {/*============== Title ==============*/}

      <h2
        className="
          mt-8
          text-2xl
          font-bold
          text-white
        "
      >
        Generating Image...
      </h2>

      {/*============== Description ==============*/}

      <p
        className="
          mt-3
          max-w-md
          text-center
          text-sm
          leading-7
          text-slate-500
        "
      >
        AI sedang membuat gambar berdasarkan prompt, reference image, dan model
        yang telah dipilih.
      </p>

      {/*============== Footer ==============*/}

      <div
        className="
          mt-10
          flex
          items-center
          gap-2
          rounded-full
          border
          border-slate-800
          bg-slate-900
          px-5
          py-2
        "
      >
        <ImageIcon size={16} className="text-cyan-400" />

        <span
          className="
            text-xs
            tracking-wide
            text-slate-400
          "
        >
          Please don't close this page
        </span>
      </div>
    </div>
  );
}
