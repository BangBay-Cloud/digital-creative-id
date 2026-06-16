"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  History,
  RefreshCw,
} from "lucide-react";

import HistoryTable from "@/components/history/HistoryTable";

export default function HistoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* HEADER */}

        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <div
            className="
              flex
              items-center
              gap-3
            "
          >
            <History
              size={20}
              className="text-cyan-400"
            />

            <h1
              className="
                text-2xl
                font-bold
              "
            >
              Riwayat Generasi
            </h1>
          </div>

          <button
            className="
              flex
              items-center
              gap-2
              text-sm
              text-slate-400
              transition-colors
              hover:text-white
            "
          >
            <RefreshCw size={15} />
            Segarkan
          </button>
        </div>

        {/* SEARCH BAR */}

        {/* SEARCH + FILTER */}

<div
  className="
    grid
    gap-4
    md:grid-cols-[1fr_220px]
  "
>
  {/* SEARCH */}

  <div
    className="
      rounded-lg
      border
      border-slate-800
      bg-slate-950
      p-4
    "
  >
    <input
      type="text"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      placeholder="Cari prompt atau model..."
      className="
        w-full
        bg-transparent
        text-sm
        text-white
        placeholder:text-slate-500
        focus:outline-none
      "
    />
  </div>

  {/* FILTER */}

  <select
    value={filter}
    onChange={(e) =>
      setFilter(e.target.value)
    }
    className="
      rounded-lg
      border
      border-slate-800
      bg-slate-950
      px-4
      text-sm
      text-white
      focus:border-cyan-500
      focus:outline-none
    "
  >
    <option value="all">
      Semua Model
    </option>

    <option value="Flux Pro">
      Flux Pro
    </option>

    <option value="Gemini Image">
      Gemini Image
    </option>

    <option value="Nano Banana">
      Nano Banana
    </option>
  </select>
</div>

        {/* HISTORY GRID */}

        <HistoryTable
          search={search}
          filter={filter}
        />

      </div>
    </DashboardLayout>
  );
}