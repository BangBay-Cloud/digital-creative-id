import { ReactNode } from "react";

interface TokenCardProps {
  currentToken: number | string;
  cost: number | string;
  remainingToken: number | string;
  children?: ReactNode;
}

export default function TokenCard({
  currentToken,
  cost,
  remainingToken,
  children,
}: TokenCardProps) {
  console.log({
    currentToken,
    cost,
    remainingToken,
  });
  return (
    <div
      className="
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        p-4
      "
    >
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">Current Token</span>

        <span>{currentToken}</span>
      </div>

      <div className="mt-3 flex justify-between text-sm">
        <span className="text-slate-400">Cost</span>

        <span className="text-cyan-400">-{cost}</span>
      </div>

      <div className="mt-3 flex justify-between text-sm">
        <span className="text-slate-400">Remaining</span>

        <span>{remainingToken}</span>
      </div>

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
