"use client";

import { Bell, Sparkles } from "lucide-react";

import { useToken } from "@/hooks/useToken";

export default function Navbar() {
  const { currentToken } = useToken();

  return (
    <header
      className="
        flex
        h-16
        items-center
        justify-between
        rounded-xl
        border
        border-slate-800
        bg-[#050A14]
        px-6
      "
    >
      {/* LEFT */}

      <div>
        <p
          className="
            text-[11px]
            uppercase
            tracking-[0.35em]
            text-cyan-400
          "
        >
          Dashboard
        </p>

        <h1
          className="
            mt-1
            text-2xl
            font-bold
          "
        >
          Welcome Back 👋
        </h1>
      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-3">
        <button
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border
            border-slate-800
            bg-slate-900
            transition-all
            hover:border-cyan-500
          "
        >
          <Bell size={18} className="text-white" />
        </button>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            border
            border-slate-800
            bg-slate-900
            px-4
            py-2
          "
        >
          <Sparkles size={18} className="text-cyan-400" />

          <div>
            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-slate-500
              "
            >
              Token
            </p>

            <p
              className="
                text-sm
                font-bold
              "
            >
              {currentToken}
            </p>
          </div>
        </div>

        <button
          className="
            rounded-xl
            bg-cyan-400
            px-6
            py-3
            text-sm
            font-bold
            text-black
            transition-all
            hover:bg-cyan-300
          "
        >
          Topup
        </button>
      </div>
    </header>
  );
}
