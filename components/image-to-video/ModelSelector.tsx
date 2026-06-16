"use client";

//============== Import ==============//

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

//============== Types ==============//

interface Model {
  id: string;
  name: string;
  cost: number;
}

interface ModelSelectorProps {
  models?: Model[];
  value: string;
  onChange: (value: string) => void;
}

//============== Component ==============//

export default function ModelSelector({
  models = [],
  value,
  onChange,
}: ModelSelectorProps) {
  const [open, setOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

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

  const selectedModel = models.find((model) => model.id === value) ?? models[0];

  return (
    <div ref={wrapperRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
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
          transition-colors
          hover:border-cyan-500
        "
      >
        <span>{selectedModel?.name}</span>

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
            rounded-xl
            border
            border-slate-800
            bg-[#0B1324]
            shadow-2xl
          "
        >
          {models.map((model) => (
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
                transition-colors

                ${
                  value === model.id
                    ? "bg-cyan-500 font-semibold text-black"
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
