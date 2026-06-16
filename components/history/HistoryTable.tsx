"use client";

import { useState } from "react";

import {
  Eye,
  Download,
  RotateCcw,
  Trash2,
} from "lucide-react";

import HistoryPreviewModal from "./HistoryPreviewModal";
import HistoryDeleteModal from "./HistoryDeleteModal";

interface HistoryTableProps {
  search: string;
  filter: string;
}

export default function HistoryTable({
  search,
  filter,
}: HistoryTableProps) {
  const [history, setHistory] = useState([
    {
      id: 1,
      model: "Flux Pro",
      prompt: "Cyberpunk cat wearing sunglasses",
      token: 25,
      createdAt: "2 menit lalu",
      imageUrl: "/dummy/history-1.jpg",
    },
    {
      id: 2,
      model: "Gemini Image",
      prompt: "Luxury villa cinematic lighting",
      token: 20,
      createdAt: "10 menit lalu",
      imageUrl: "/dummy/history-2.jpg",
    },
    {
      id: 3,
      model: "Nano Banana",
      prompt: "Indonesian girl portrait photo",
      token: 15,
      createdAt: "30 menit lalu",
      imageUrl: "/dummy/history-3.jpg",
    },
  ]);

  const [selectedItem, setSelectedItem] =
    useState<(typeof history)[number] | null>(
      null
    );

  const [deleteItem, setDeleteItem] =
    useState<(typeof history)[number] | null>(
      null
    );

  const filteredHistory = history.filter(
    (item) => {
      const matchSearch =
        item.model
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.prompt
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchFilter =
        filter === "all" ||
        item.model === filter;

      return (
        matchSearch &&
        matchFilter
      );
    }
  );

  if (filteredHistory.length === 0) {
    return (
      <div
        className="
          rounded-lg
          border
          border-dashed
          border-slate-800
          bg-slate-950
          py-16
          text-center
        "
      >
        <p className="text-slate-400">
          Tidak ada data yang ditemukan.
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        className="
          overflow-hidden
          rounded-lg
          border
          border-slate-800
          bg-slate-950
        "
      >
        <div className="overflow-x-auto">
          <table className="w-full">

            <thead>
              <tr
                className="
                  border-b
                  border-slate-800
                  bg-slate-900/50
                  text-left
                "
              >
                <th className="p-4 text-sm">
                  Preview
                </th>

                <th className="p-4 text-sm">
                  Model
                </th>

                <th className="p-4 text-sm">
                  Prompt
                </th>

                <th className="p-4 text-sm">
                  Token
                </th>

                <th className="p-4 text-sm">
                  Created
                </th>

                <th className="p-4 text-sm">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredHistory.map((item) => (
                <tr
                  key={item.id}
                  className="
                    border-b
                    border-slate-800
                    transition-colors
                    hover:bg-slate-900/40
                  "
                >
                  {/* PREVIEW */}

                  <td className="p-4">
                    <div
                      className="
                        h-14
                        w-14
                        rounded-lg
                        border
                        border-slate-800
                        bg-slate-900
                      "
                    />
                  </td>

                  {/* MODEL */}

                  <td className="p-4">
                    <span className="font-medium">
                      {item.model}
                    </span>
                  </td>

                  {/* PROMPT */}

                  <td className="p-4">
                    <p
                      className="
                        max-w-xs
                        truncate
                        text-slate-400
                      "
                    >
                      {item.prompt}
                    </p>
                  </td>

                  {/* TOKEN */}

                  <td className="p-4">
                    <span
                      className="
                        rounded-full
                        border
                        border-cyan-500/20
                        bg-cyan-500/10
                        px-2.5
                        py-1
                        text-xs
                        font-medium
                        text-cyan-400
                      "
                    >
                      {item.token} Token
                    </span>
                  </td>

                  {/* CREATED */}

                  <td
                    className="
                      p-4
                      text-sm
                      text-slate-500
                    "
                  >
                    {item.createdAt}
                  </td>

                  {/* ACTION */}

                  <td className="p-4">
                    <div
                      className="
                        flex
                        items-center
                        gap-1
                      "
                    >
                      {/* PREVIEW */}

                      <button
                        onClick={() =>
                          setSelectedItem(item)
                        }
                        className="
                          rounded-lg
                          p-2
                          transition-colors
                          hover:bg-slate-800
                        "
                      >
                        <Eye size={16} />
                      </button>

                      {/* DOWNLOAD */}

                      <button
                        onClick={() =>
                          alert(
                            "Download akan aktif setelah storage terhubung."
                          )
                        }
                        className="
                          rounded-lg
                          p-2
                          transition-colors
                          hover:bg-slate-800
                        "
                      >
                        <Download size={16} />
                      </button>

                      {/* REUSE */}

                      <button
                        onClick={() => {
                          localStorage.setItem(
                            "reuse-prompt",
                            item.prompt
                          );

                          window.location.href =
                            "/prompt-to-image";
                        }}
                        className="
                          rounded-lg
                          p-2
                          transition-colors
                          hover:bg-slate-800
                        "
                      >
                        <RotateCcw size={16} />
                      </button>

                      {/* DELETE */}

                      <button
                        onClick={() =>
                          setDeleteItem(item)
                        }
                        className="
                          rounded-lg
                          p-2
                          text-red-400
                          transition-colors
                          hover:bg-red-500/10
                        "
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* PREVIEW MODAL */}

      {selectedItem && (
        <HistoryPreviewModal
          open={true}
          onClose={() =>
            setSelectedItem(null)
          }
          model={selectedItem.model}
          prompt={selectedItem.prompt}
          token={selectedItem.token}
          createdAt={selectedItem.createdAt}
        />
      )}

      {/* DELETE MODAL */}

      {deleteItem && (
        <HistoryDeleteModal
          open={true}
          onClose={() =>
            setDeleteItem(null)
          }
          onConfirm={() => {
            setHistory((prev) =>
              prev.filter(
                (item) =>
                  item.id !== deleteItem.id
              )
            );

            setDeleteItem(null);
          }}
        />
      )}
    </>
  );
}