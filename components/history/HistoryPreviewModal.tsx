"use client";

import { X } from "lucide-react";

interface HistoryPreviewModalProps {
  open: boolean;
  onClose: () => void;
  model: string;
  prompt: string;
  token: number;
  createdAt: string;
}

export default function HistoryPreviewModal({
  open,
  onClose,
  model,
  prompt,
  token,
  createdAt,
}: HistoryPreviewModalProps) {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        p-4
      "
    >
      <div
        className="
          w-full
          max-w-2xl
          rounded-lg
          border
          border-slate-800
          bg-slate-950
          overflow-hidden
        "
      >
        {/* HEADER */}

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-slate-800
            p-4
          "
        >
          <h2 className="font-semibold">
            Preview History
          </h2>

          <button
            onClick={onClose}
            className="
              rounded-lg
              p-2
              hover:bg-slate-800
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* IMAGE */}

        <div
          className="
            flex
            h-80
            items-center
            justify-center
            bg-slate-900
          "
        >
          <span className="text-slate-500">
            Preview Image
          </span>
        </div>

        {/* INFO */}

        <div className="space-y-4 p-5">

          <div>
            <p className="text-xs text-slate-500">
              Model
            </p>

            <p className="font-medium">
              {model}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Prompt
            </p>

            <p className="text-sm text-slate-300">
              {prompt}
            </p>
          </div>

          <div className="flex gap-8">

            <div>
              <p className="text-xs text-slate-500">
                Token
              </p>

              <p>{token}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Created
              </p>

              <p>{createdAt}</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}