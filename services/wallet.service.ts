import {
  TopupPackage,
} from "@/types/wallet";

import {
  TransactionData,
} from "@/types/transaction";

export class WalletService {
  static getPackages(): TopupPackage[] {
    return [
      {
        id: 1,
        token: 100,
        price: "Rp 10.000",
      },

      {
        id: 2,
        token: 500,
        price: "Rp 45.000",
      },

      {
        id: 3,
        token: 1000,
        price: "Rp 80.000",
      },
    ];
  }

  static createTransaction(
    token: number,
    price: string
  ): TransactionData {
    return {
      id: Date.now(),

      date:
        new Date().toLocaleDateString(
          "id-ID"
        ),

      token,

      price,

      status: "Success",
    };
  }

  static formatCurrency(
    value: string
  ) {
    return value;
  }
}