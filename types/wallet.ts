export interface WalletData {
  currentToken: number;

  totalTopup: number;

  totalTransaction: number;
}

export interface TopupPackage {
  id: number;

  name: string;

  token: number;

  price: string;

  description: string;

  popular: boolean;
}
