"use client";

import { useState } from "react";

import { WalletService } from "@/services/wallet.service";
import { useWallet } from "@/hooks/useWallet";

export default function TopupCard() {
  const { buyToken } = useWallet();

  const packages = WalletService.getPackages();

  const [loadingId, setLoadingId] =
    useState<number | null>(null);

  async function handleBuy(
    id: number,
    token: number,
    price: string
  ) {
    setLoadingId(id);

    try {
      await buyToken(token, price);
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Topup Package
      </h2>

      <div className="space-y-4">

        {packages.map((item) => (
          <div
            key={item.id}
            className="
              flex
              items-center
              justify-between
              bg-slate-900
              border
              border-slate-800
              rounded-xl
              p-5
            "
          >
            <div>
              <h3 className="text-xl font-semibold">
                {item.token} Token
              </h3>

              <p className="text-slate-400 mt-1">
                {item.price}
              </p>
            </div>

            <button
              onClick={() =>
                handleBuy(
                  item.id,
                  item.token,
                  item.price
                )
              }
              disabled={loadingId === item.id}
              className="
              min-w-28
              bg-cyan-500
              hover:bg-cyan-400
              disabled:bg-slate-700
              disabled:text-slate-400
              disabled:cursor-not-allowed
              cursor-pointer
              text-black
              font-bold
              py-3
              px-6
              rounded-xl
              transition-all
              duration-300
              "
            >
              {loadingId === item.id
                ? "Processing..."
                : "Buy"}
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}