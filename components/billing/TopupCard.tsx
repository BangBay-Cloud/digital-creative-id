"use client";

import { useState } from "react";

import { WalletService } from "@/services/wallet.service";

interface TopupCardProps {
  onBuyToken: (
    packageName: string,
    token: number,
    price: string,
  ) => Promise<void>;
}

export default function TopupCard({ onBuyToken }: TopupCardProps) {
  const packages = WalletService.getPackages();

  const [loadingId, setLoadingId] = useState<number | null>(null);

  async function handleBuy(
    id: number,
    packageName: string,
    token: number,
    price: string,
  ) {
    setLoadingId(id);

    try {
      await onBuyToken(packageName, token, price);
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div
      className="
        rounded-lg
        border
        border-slate-800
        bg-slate-950
        p-6
      "
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold">Token Package</h2>

        <p className="mt-2 text-sm text-slate-400">
          Pilih paket token sesuai kebutuhan produksi konten AI Anda.
        </p>
      </div>

      <div
        className="
          grid
          gap-3
          sm:grid-cols-2
          xl:grid-cols-3
        "
      >
        {packages.map((item) => (
          <div
            key={item.id}
            className="
              relative
              rounded-lg
              border
              border-slate-800
              bg-slate-900
              p-3
              transition-all
              duration-300
              hover:border-cyan-500
              hover:shadow-lg
              hover:shadow-cyan-500/10
            "
          >
            {item.popular && (
              <div
                className="
                  absolute
                  right-4
                  top-4
                  rounded-lg
                  bg-cyan-500
                  px-3
                  py-1
                  text-[10px]
                  font-bold
                  text-black
                "
              >
                MOST POPULAR
              </div>
            )}

            <h3
              className="
                text-xl
                font-bold
                text-white
              "
            >
              {item.name}
            </h3>

            <p
              className="
                mt-1
                text-xs
                text-slate-400
              "
            >
              {item.description}
            </p>

            <div className="mt-4">
              <p
                className="
                  text-2xl
                  font-bold
                  text-cyan-400
                "
              >
                {new Intl.NumberFormat("id-ID").format(item.token)}
              </p>

              <p className="text-sm text-slate-500">Token</p>
            </div>

            <div className="mt-4">
              <p
                className="
                  text-lg
                  font-bold
                  text-white
                "
              >
                {item.price}
              </p>
            </div>

            <button
              onClick={() =>
                handleBuy(item.id, item.name, item.token, item.price)
              }
              disabled={loadingId === item.id}
              className="
                mt-4
                w-full
                rounded-xl
                bg-cyan-500
                px-4
                py-2
                font-bold
                text-black
                transition-all
                duration-300
                hover:bg-cyan-400
                disabled:cursor-not-allowed
                disabled:bg-slate-700
                disabled:text-slate-400
              "
            >
              {loadingId === item.id ? "Processing..." : "Buy Token"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
