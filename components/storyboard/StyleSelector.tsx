"use client";

//============== Import ==============//

import { ChevronDown, Check } from "lucide-react";

import { useEffect, useRef, useState } from "react";

//============== Types ==============//

interface StyleSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
}

//============== Data ==============//

const STYLES = [
  {
    id: "ugc",
    name: "UGC",
  },
  {
    id: "affiliate",
    name: "Affiliate",
  },
  {
    id: "cinematic",
    name: "Cinematic",
  },
  {
    id: "viral",
    name: "Viral",
  },
];

//============== Component ==============//

export default function StyleSelector({
  value = "ugc",
  onChange,
}: StyleSelectorProps) {
  const [selected, setSelected] = useState(value);

  const [open, setOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleSelect(style: string) {
    setSelected(style);

    onChange?.(style);

    setOpen(false);
  }

  const selectedLabel =
    STYLES.find((item) => item.id === selected)?.name ?? "UGC";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          flex
          h-14
          w-full
          items-center
          justify-between
          rounded-xl
          border
          border-slate-800
          bg-slate-900
          px-4
          text-left
          transition-all
          duration-200
          hover:border-cyan-500
        "
      >
        <span className="font-medium text-white">{selectedLabel}</span>

        <ChevronDown
          size={18}
          className={`
            transition-transform
            duration-300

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
            top-16
            z-50
            overflow-hidden
            rounded-xl
            border
            border-slate-800
            bg-slate-900
            shadow-2xl
            animate-in
            fade-in
            zoom-in-95
            duration-200
          "
        >
          {STYLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className="
                flex
                w-full
                items-center
                justify-between
                px-4
                py-3
                text-left
                transition-colors
                duration-200
                hover:bg-cyan-500/10
              "
            >
              <span
                className={`
                  font-medium

                  ${selected === item.id ? "text-cyan-400" : "text-white"}
                `}
              >
                {item.name}
              </span>

              {selected === item.id && (
                <Check size={16} className="text-cyan-400" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
