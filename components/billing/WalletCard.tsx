"use client";

import { Wallet } from "lucide-react";

interface WalletCardProps {
  currentToken: number;
}

export default function WalletCard({ currentToken }: WalletCardProps) {
  return (
    <div
      className="
        h-28
        rounded-lg
        border
        border-slate-800
        bg-slate-950
        px-5
        py-4
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">Current Token</p>

          <h2
            className="
              mt-1
              text-3xl
              font-bold
            "
          >
            {new Intl.NumberFormat("id-ID").format(currentToken)}
          </h2>

          <p
            className="
              mt-1
              text-xs
              text-cyan-400
            "
          >
            Ready for AI Generation
          </p>
        </div>

        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-xl
            bg-cyan-500
          "
        >
          <Wallet size={24} className="text-black" />
        </div>
      </div>
    </div>
  );
}
