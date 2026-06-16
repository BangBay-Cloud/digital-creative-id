"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

import WalletCard from "@/components/billing/WalletCard";
import TopupCard from "@/components/billing/TopupCard";
import TransactionTable from "@/components/billing/TransactionTable";

export default function BillingPage() {
  return (
    <DashboardLayout>

      <div className="space-y-8">

        <div>

          <p className="text-cyan-400 text-sm uppercase tracking-widest">
            BILLING
          </p>

          <h1 className="text-5xl font-bold mt-2">
            Wallet & Topup 💳
          </h1>

          <p className="text-slate-400 mt-3">
            Kelola token dan riwayat transaksi Anda.
          </p>

        </div>

        <div className="grid grid-cols-3 gap-6">

          <div className="col-span-1">

            <WalletCard />

          </div>

          <div className="col-span-2">

            <TopupCard />

          </div>

        </div>

        <TransactionTable />

      </div>

    </DashboardLayout>
  );
}