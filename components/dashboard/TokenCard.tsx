"use client";

import { Sparkles } from "lucide-react";
import { useToken } from "@/hooks/useToken";

type TokenCardProps = {
  title: string;
};

export default function TokenCard({ title }: TokenCardProps) {
  const { currentToken } = useToken();

  const maxToken = 1000;

  const progress = Math.max(0, Math.min((currentToken / maxToken) * 100, 100));

  return (
    <div
      className="
        relative
        flex
        min-h-70
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
        p-7
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-500
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-10
          -top-10
          h-32
          w-32
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      {/* ================= HEADER ================= */}

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p
            className="
              text-xs
              uppercase
              tracking-[0.3em]
              text-slate-500
            "
          >
            {title}
          </p>

          <h2 className="mt-4 text-5xl font-bold">{currentToken}</h2>

          <p className="mt-3 text-sm text-cyan-400">
            Ready to generate AI content
          </p>
        </div>

        <div
          className="
            -mt-4
            translate-x-4
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            border
            border-cyan-500/30
            bg-cyan-500/10
          "
        >
          <Sparkles size={20} className="text-cyan-400" />
        </div>
      </div>

      {/* ================= BODY ================= */}

      <div className="flex-1" />

      {/* ================= FOOTER ================= */}

      <div className="relative z-10 mt-auto">
        <div
          className="h-2 overflow-hidden rounded-full bg-slate-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="
              h-full
              rounded-full
              bg-cyan-500
              transition-all
              duration-500
              ease-in-out
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>
            {currentToken} / {maxToken} Token
          </span>

          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
