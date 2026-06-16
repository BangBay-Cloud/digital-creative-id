"use client";

import {
  Check,
  Sparkles,
  Camera,
  Clapperboard,
  ShoppingBag,
} from "lucide-react";

import { useState } from "react";

interface StyleSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
}

const STYLES = [
  {
    id: "ugc",
    name: "UGC",
    description: "Natural creator style",
    icon: Camera,
  },
  {
    id: "affiliate",
    name: "Affiliate",
    description: "High conversion selling",
    icon: ShoppingBag,
  },
  {
    id: "cinematic",
    name: "Cinematic",
    description: "Premium commercial",
    icon: Clapperboard,
  },
  {
    id: "viral",
    name: "Viral",
    description: "Fast hook & engagement",
    icon: Sparkles,
  },
];

export default function StyleSelector({
  value = "ugc",
  onChange,
}: StyleSelectorProps) {
  const [selected, setSelected] =
    useState(value);

  function handleSelect(id: string) {
    setSelected(id);

    onChange?.(id);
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
          STYLE
        </p>

        <h2
          className="
            mt-2
            text-2xl
            font-bold
          "
        >
          Story Style
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Pilih gaya storyboard yang akan
          digunakan AI untuk membuat visual,
          dialog, dan alur video.
        </p>

      </div>

      {/* GRID */}

      <div className="grid grid-cols-2 gap-4">

        {STYLES.map((item) => {

          const Icon = item.icon;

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
                overflow-hidden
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

              {/* ACTIVE */}

              {active && (

                <div
                  className="
                    absolute
                    right-4
                    top-4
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

              {/* ICON */}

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

                <Icon
                  size={24}
                  className="text-cyan-400"
                />

              </div>

              {/* CONTENT */}

              <div className="mt-5">

                <h3 className="text-lg font-bold">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {item.description}
                </p>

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
          Selected Style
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
          {
            STYLES.find(
              (item) =>
                item.id === selected
            )?.name
          }
        </span>

      </div>

    </div>
  );
}