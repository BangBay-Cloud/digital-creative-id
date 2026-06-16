"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { MODELS } from "@/constants/models";
import { PromptModelId } from "@/types/prompt-to-image";

interface ModelSelectorProps {
  selectedModelId: PromptModelId;
  onChange: (value: PromptModelId) => void;
}

export default function ModelSelector({
  selectedModelId,
  onChange,
}: ModelSelectorProps) {
  const [open, setOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  const selected =
    MODELS.find((model) => model.id === selectedModelId) || MODELS[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          flex
          w-full
          items-center
          justify-between
          rounded-xl
          border
          border-slate-800
          bg-slate-900
          px-4
          py-3
          text-left
          transition-all
          hover:border-cyan-500
        "
      >
        <span>{selected.name}</span>

        <ChevronDown
          size={18}
          className={`
            transition-transform
            duration-200
            ${open ? "rotate-180" : ""}
          `}
        />
      </button>

      {open && (
        <div
          className="
            absolute
            left-0
            right-0
            z-50
            mt-2
            overflow-hidden
            rounded-2xl
            border
            border-slate-800
            bg-[#0B1324]
            shadow-xl
          "
        >
          {MODELS.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => {
                onChange(model.id);
                setOpen(false);
              }}
              className={`
                flex
                w-full
                items-center
                justify-between
                px-4
                py-3
                text-left
                transition-all

                ${
                  selectedModelId === model.id
                    ? "bg-cyan-500 text-black font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <span>{model.name}</span>

              <span className="text-xs opacity-70">{model.cost} Token</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
