"use client";

import { Wallet } from "lucide-react";
import { useToken } from "@/hooks/useToken";

export default function WalletCard() {
  const { currentToken } = useToken();

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm">Current Token</p>

          <h2 className="text-4xl font-bold mt-2">{currentToken}</h2>

          <p className="text-cyan-400 text-sm mt-2">Ready for AI Generation</p>
        </div>

        <div className="w-16 h-16 rounded-2xl bg-cyan-500 flex items-center justify-center">
          <Wallet size={30} className="text-black" />
        </div>
      </div>
    </div>
  );
}
