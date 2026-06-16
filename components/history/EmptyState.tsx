"use client";

import Link from "next/link";
import {
  ImageIcon,
  Sparkles,
} from "lucide-react";

export default function EmptyState() {
  return (
    <div
      className="
        rounded-lg
        border
        border-dashed
        border-slate-800
        bg-slate-950
        px-8
        py-24
        text-center
      "
    >
      {/* ICON */}

      <div className="flex justify-center">

        <div
          className="
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-lg
            border
            border-cyan-500/20
            bg-cyan-500/10
          "
        >
          <ImageIcon
            size={38}
            className="text-cyan-400"
          />
        </div>

      </div>

      {/* TITLE */}

      <h3
        className="
          mt-6
          text-2xl
          font-bold
          text-white
        "
      >
        Riwayat Masih Kosong
      </h3>

      {/* DESCRIPTION */}

      <p
        className="
          mx-auto
          mt-3
          max-w-md
          text-slate-400
        "
      >
        Anda belum memiliki hasil generasi AI.
        Mulai buat gambar pertama Anda dan
        semua hasil akan tersimpan di sini.
      </p>

      {/* CTA */}

      <Link
        href="/prompt-to-image"
        className="
          mt-8
          inline-flex
          items-center
          gap-2
          rounded-lg
          bg-cyan-500
          px-5
          py-3
          text-sm
          font-semibold
          text-black
          transition-all
          duration-300
          hover:bg-cyan-400
        "
      >
        <Sparkles size={16} />

        Buat Gambar Sekarang
      </Link>

    </div>
  );
}