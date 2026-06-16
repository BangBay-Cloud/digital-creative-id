"use client";

import { useMemo } from "react";

export interface TokenData {
  currentToken: number;
  cost: number;
  remainingToken: number;
}

export function useToken(cost: number = 0): TokenData {
  // sementara menggunakan dummy data
  // nanti bisa diganti API / Zustand / Context

  const currentToken = 100;

  const remainingToken = useMemo(() => {
    return Math.max(currentToken - cost, 0);
  }, [currentToken, cost]);

  return {
    currentToken,
    cost,
    remainingToken,
  };
}
