import { TopupPackage } from "@/types/wallet";

import { TransactionData } from "@/types/transaction";

export class WalletService {
  static getPackages(): TopupPackage[] {
    return [
      {
        id: 1,
        name: "Starter",
        token: 1000,
        price: "Rp 49.000",
        description: "Cocok untuk pengguna baru dan testing AI Studio.",
        popular: false,
      },

      {
        id: 2,
        name: "Creator",
        token: 5000,
        price: "Rp 199.000",
        description: "Pilihan terbaik untuk affiliate dan content creator.",
        popular: true,
      },

      {
        id: 3,
        name: "Agency",
        token: 15000,
        price: "Rp 499.000",
        description: "Untuk tim, agency, dan produksi konten skala besar.",
        popular: false,
      },

      {
        id: 4,
        name: "Pro",
        token: 30000,
        price: "Rp 799.000",
        description: "Untuk creator yang produksi konten setiap hari.",
        popular: false,
      },

      {
        id: 5,
        name: "Unlimited",
        token: 100000,
        price: "Rp 1.999.000",
        description: "Untuk bisnis dan penggunaan skala besar.",
        popular: false,
      },
    ];
  }

  static createTransaction(
    packageName: string,
    token: number,
    price: string,
  ): TransactionData {
    return {
      id: Date.now(),

      date: new Date().toLocaleDateString("id-ID"),

      packageName,

      token,

      price,

      status: "Success",
    };
  }

  static formatCurrency(value: string) {
    return value;
  }
}
