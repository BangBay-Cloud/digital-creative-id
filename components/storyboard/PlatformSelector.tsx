"use client";

//============== Import ==============//

import {
  Smartphone,
  ShoppingBag,
  Camera,
  Play,
  ChevronDown,
  Check,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";

//============== Types ==============//

interface PlatformSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
}

//============== Data ==============//

const PLATFORMS = [
  {
    id: "tiktok",
    name: "TikTok",
    icon: Smartphone,
  },
  {
    id: "shopee",
    name: "Shopee",
    icon: ShoppingBag,
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: Camera,
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: Play,
  },
];

//============== Component ==============//

export default function PlatformSelector({
  value = "tiktok",
  onChange,
}: PlatformSelectorProps) {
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

  function handleSelect(id: string) {
    setSelected(id);

    onChange?.(id);

    setOpen(false);
  }

  const selectedPlatform =
    PLATFORMS.find((item) => item.id === selected) ?? PLATFORMS[0];

  const SelectedIcon = selectedPlatform.icon;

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
          transition-all
          duration-200
          hover:border-cyan-500
        "
      >
        <div className="flex items-center gap-3">
          <SelectedIcon size={18} className="text-cyan-400" />

          <span className="font-medium text-white">
            {selectedPlatform.name}
          </span>
        </div>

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
          {PLATFORMS.map((item) => {
            const Icon = item.icon;

            const active = selected === item.id;

            return (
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
                  transition-colors
                  duration-200
                  hover:bg-cyan-500/10
                "
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={18}
                    className="
                      text-cyan-400
                    "
                  />

                  <span
                    className={`
                      font-medium

                      ${active ? "text-cyan-400" : "text-white"}
                    `}
                  >
                    {item.name}
                  </span>
                </div>

                {active && (
                  <Check
                    size={16}
                    className="
                      text-cyan-400
                    "
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
