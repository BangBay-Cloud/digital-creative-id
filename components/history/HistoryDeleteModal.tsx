"use client";

import { Trash2, X } from "lucide-react";

interface HistoryDeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function HistoryDeleteModal({
  open,
  onClose,
  onConfirm,
}: HistoryDeleteModalProps) {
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
          max-w-md
          rounded-lg
          border
          border-slate-800
          bg-slate-950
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
            Hapus Riwayat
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

        {/* BODY */}

        <div className="p-5">

          <div
            className="
              mx-auto
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              bg-red-500/10
            "
          >
            <Trash2
              size={24}
              className="text-red-400"
            />
          </div>

          <p
            className="
              text-center
              text-slate-300
            "
          >
            Yakin ingin menghapus
            riwayat ini?
          </p>

          <p
            className="
              mt-2
              text-center
              text-sm
              text-slate-500
            "
          >
            Tindakan ini tidak dapat
            dibatalkan.
          </p>

        </div>

        {/* FOOTER */}

        <div
          className="
            flex
            justify-end
            gap-2
            border-t
            border-slate-800
            p-4
          "
        >
          <button
            onClick={onClose}
            className="
              rounded-lg
              border
              border-slate-800
              px-4
              py-2
              text-sm
            "
          >
            Batal
          </button>

          <button
            onClick={onConfirm}
            className="
              rounded-lg
              bg-red-500
              px-4
              py-2
              text-sm
              font-medium
              text-white
            "
          >
            Hapus
          </button>

        </div>

      </div>
    </div>
  );
}