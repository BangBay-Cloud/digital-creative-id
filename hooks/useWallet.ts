"use client";

import { useState } from "react";

import { WalletService } from "@/services/wallet.service";

import type { WalletData } from "@/types/wallet";

export function useWallet() {
  const [token, setToken] = useState(100);

  const [loading, setLoading] = useState(false);

  const [transactions, setTransactions] = useState<any[]>([]);

  const wallet: WalletData = {
    currentToken: token,

    totalTopup: transactions.reduce((total, item) => total + item.token, 0),

    totalTransaction: transactions.length,
  };

  async function buyToken(amount: number, price: string) {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setToken((prev) => prev + amount);

    const transaction = WalletService.createTransaction(amount, price);

    setTransactions((prev) => [transaction, ...prev]);

    setLoading(false);
  }

  return {
    wallet,

    loading,

    transactions,

    buyToken,
  };
}
