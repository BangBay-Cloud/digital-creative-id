"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  value?: string;
  defaultValue?: string;
  options: Option[];
  onChange?: (value: string) => void;
}

export default function Select({
  value,
  defaultValue,
  options,
  onChange,
}: SelectProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);

  const [selected, setSelected] = useState(
    value || defaultValue || options[0]?.value,
  );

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

  const current = options.find((item) => item.value === selected) || options[0];

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          flex
          h-12
          w-full
          items-center
          justify-between
          rounded-xl
          border
          border-slate-800
          bg-slate-900
          px-4
          text-sm
          text-white
          transition-all
          hover:border-cyan-500
        "
      >
        <span>{current.label}</span>

        <ChevronDown
          size={18}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          className="
            absolute
            z-50
            mt-2
            w-full
            overflow-hidden
            rounded-xl
            border
            border-slate-800
            bg-slate-900
            shadow-2xl
          "
        >
          {options.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                setSelected(item.value);
                setOpen(false);
                onChange?.(item.value);
              }}
              className={`
                flex
                w-full
                items-center
                px-4
                py-3
                text-left
                text-sm
                transition-all

                ${
                  selected === item.value
                    ? "bg-cyan-500 text-black font-semibold"
                    : "text-white hover:bg-slate-800"
                }
              `}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
