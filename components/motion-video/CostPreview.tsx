"use client";

interface CostPreviewProps {
  currentToken: number;
  cost: number;
  remainingToken: number;
}

export default function CostPreview({
  currentToken,
  cost,
  remainingToken,
}: CostPreviewProps) {
  return (
    <div
      className="
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        p-5
      "
    >
      <div className="flex justify-between">
        <span className="text-slate-400">Current Token</span>

        <span className="font-bold">{currentToken}</span>
      </div>

      <div className="mt-3 flex justify-between">
        <span className="text-slate-400">Cost</span>

        <span className="font-bold text-cyan-400">-{cost}</span>
      </div>

      <div className="mt-3 flex justify-between">
        <span className="text-slate-400">Remaining</span>

        <span className="font-bold">{remainingToken}</span>
      </div>
    </div>
  );
}
