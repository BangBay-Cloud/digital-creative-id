"use client";

import { useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import WalletCard from "@/components/billing/WalletCard";
import TopupCard from "@/components/billing/TopupCard";
import TransactionTable from "@/components/billing/TransactionTable";

import { WalletService } from "@/services/wallet.service";

import type { TransactionData } from "@/types/transaction";

export default function BillingPage() {
  const [currentToken, setCurrentToken] = useState(100);

  const [loading, setLoading] = useState(false);

  const [transactions, setTransactions] = useState<TransactionData[]>([]);

  async function handleBuyToken(
    packageName: string,
    token: number,
    price: string,
  ) {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setCurrentToken((prev) => prev + token);

    const transaction = WalletService.createTransaction(
      packageName,
      token,
      price,
    );

    setTransactions((prev) => [transaction, ...prev]);

    setLoading(false);
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1
            className="
              text-2xl
              font-bold
            "
          >
            💳 Wallet & Topup
          </h1>

          <p className="mt-2 text-slate-400">
            Kelola token dan riwayat transaksi Anda.
          </p>
        </div>

        <div
          className="
            grid
            gap-4
            xl:grid-cols-3
          "
        >
          {/* LEFT */}

          <div
            className="
              flex
    flex-col
    gap-4
    xl:col-span-1
            "
          >
            <WalletCard currentToken={currentToken} />

            <TransactionTable transactions={transactions} loading={loading} />
          </div>

          {/* RIGHT */}

          <div
            className="
              xl:col-span-2
            "
          >
            <TopupCard onBuyToken={handleBuyToken} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
