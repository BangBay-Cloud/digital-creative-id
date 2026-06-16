"use client";

import {
  Clock3,
  Check,
} from "lucide-react";

import { useState } from "react";

interface DurationSelectorProps {
  value?: number;
  onChange?: (value: number) => void;
}

const DURATIONS = [
  {
    id: 15,
    title: "15 Seconds",
    subtitle: "Quick Hook",
    cost: 10,
  },
  {
    id: 30,
    title: "30 Seconds",
    subtitle: "Standard UGC",
    cost: 20,
  },
  {
    id: 60,
    title: "60 Seconds",
    subtitle: "Full Review",
    cost: 35,
  },
];

export default function DurationSelector({
  value = 15,
  onChange,
}: DurationSelectorProps) {
  const [selected, setSelected] =
    useState(value);

  function handleSelect(
    duration: number
  ) {
    setSelected(duration);

    onChange?.(duration);
  }

  return (
    <div className="space-y-4">

      {/* HEADER */}

      <div>

        <p
          className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-cyan-400
          "
        >
          DURATION
        </p>

        <h2
          className="
            mt-2
            text-2xl
            font-bold
          "
        >
          Story Duration
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          AI akan menyesuaikan jumlah scene,
          dialog, pacing, dan CTA berdasarkan
          durasi yang dipilih.
        </p>

      </div>

      {/* CARD */}

      <div className="space-y-3">

        {DURATIONS.map((item) => {

          const active =
            selected === item.id;

          return (

            <button
              key={item.id}
              type="button"
              onClick={() =>
                handleSelect(item.id)
              }
              className={`
                relative
                w-full
                rounded-3xl
                border
                p-5
                text-left
                transition-all
                duration-300

                ${
                  active
                    ? "border-cyan-500 bg-cyan-500/10"
                    : "border-slate-800 bg-slate-950 hover:border-cyan-500/50"
                }
              `}
            >

              {active && (

                <div
                  className="
                    absolute
                    right-5
                    top-5
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    bg-cyan-400
                    text-black
                  "
                >

                  <Check size={16} />

                </div>

              )}

              <div className="flex items-start gap-4">

                <div
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-cyan-500/10
                  "
                >

                  <Clock3
                    size={24}
                    className="text-cyan-400"
                  />

                </div>

                <div className="flex-1">

                  <h3 className="text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.subtitle}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-xs text-slate-500">
                    Cost
                  </p>

                  <p className="mt-1 text-lg font-bold text-cyan-400">
                    {item.cost}
                  </p>

                  <p className="text-xs text-slate-500">
                    Token
                  </p>

                </div>

              </div>

            </button>

          );

        })}

      </div>

      {/* FOOTER */}

      <div
        className="
          flex
          items-center
          justify-between
          rounded-2xl
          border
          border-slate-800
          bg-slate-900
          px-5
          py-4
        "
      >

        <span className="text-sm text-slate-400">
          Selected Duration
        </span>

        <span
          className="
            rounded-xl
            bg-cyan-500/10
            px-3
            py-1
            text-sm
            font-semibold
            text-cyan-400
          "
        >
          {selected} Seconds
        </span>

      </div>

    </div>
  );
}