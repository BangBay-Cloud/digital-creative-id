export interface WalletData {
  currentToken: number;

  totalTopup: number;

  totalTransaction: number;
}

export interface TopupPackage {
  id: number;

  token: number;

  price: string;
}