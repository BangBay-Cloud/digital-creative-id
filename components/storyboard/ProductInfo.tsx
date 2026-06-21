"use client";

//============== Import ==============//

import {
  Package,
  Tag,
  FileText,
  ChevronDown,
  Check,
  Shirt,
  Sparkles,
  Laptop,
  House,
  UtensilsCrossed,
  HeartPulse,
  Box,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";

//============== Types ==============//

interface ProductInfoProps {
  productName?: string;
  productCategory?: string;
  productDescription?: string;

  onProductNameChange?: (value: string) => void;

  onProductCategoryChange?: (value: string) => void;

  onProductDescriptionChange?: (value: string) => void;
}

//============== Data ==============//

const CATEGORIES = [
  {
    id: "fashion",
    name: "Fashion",
    icon: Shirt,
  },
  {
    id: "beauty",
    name: "Beauty",
    icon: Sparkles,
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: Laptop,
  },
  {
    id: "home",
    name: "Home Living",
    icon: House,
  },
  {
    id: "food",
    name: "Food & Beverage",
    icon: UtensilsCrossed,
  },
  {
    id: "health",
    name: "Health",
    icon: HeartPulse,
  },
  {
    id: "other",
    name: "Other",
    icon: Box,
  },
];

//============== Component ==============//

export default function ProductInfo({
  productName = "",
  productCategory = "",
  productDescription = "",

  onProductNameChange,
  onProductCategoryChange,
  onProductDescriptionChange,
}: ProductInfoProps) {
  const [open, setOpen] = useState(false);

  const [selected, setSelected] = useState(productCategory || "fashion");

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

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleCategory(value: string) {
    setSelected(value);

    onProductCategoryChange?.(value);

    setOpen(false);
  }

  const selectedCategory =
    CATEGORIES.find((item) => item.id === selected) ?? CATEGORIES[0];

  const SelectedIcon = selectedCategory.icon;

  return (
    <div
      className="
        space-y-5
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
        p-5
      "
    >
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
          PRODUCT
        </p>

        <h2
          className="
            mt-2
            text-2xl
            font-bold
          "
        >
          Product Information
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Informasi ini akan digunakan AI untuk membuat storyboard yang lebih
          akurat.
        </p>
      </div>

      {/* PRODUCT NAME */}

      <div className="space-y-2">
        <label
          className="
            flex
            items-center
            gap-2
            text-sm
            font-semibold
          "
        >
          <Package size={16} className="text-cyan-400" />
          Product Name
        </label>

        <input
          type="text"
          value={productName}
          onChange={(e) => onProductNameChange?.(e.target.value)}
          placeholder="Contoh : Baju Tidur Satin Premium"
          className="
            w-full
            rounded-2xl
            border
            border-slate-800
            bg-slate-900
            px-4
            py-3
            outline-none
            transition-all
            focus:border-cyan-500
          "
        />
      </div>
      {/* CATEGORY */}

      <div ref={containerRef} className="space-y-2">
        <label
          className="
            flex
            items-center
            gap-2
            text-sm
            font-semibold
          "
        >
          <Tag size={16} className="text-cyan-400" />
          Category
        </label>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="
              flex
              h-14
              w-full
              items-center
              justify-between
              rounded-2xl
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
                {selectedCategory.name}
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
                rounded-2xl
                border
                border-slate-800
                bg-slate-900
                shadow-2xl
              "
            >
              {CATEGORIES.map((item) => {
                const Icon = item.icon;

                const active = selected === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCategory(item.id)}
                    className="
                        flex
                        w-full
                        items-center
                        justify-between
                        px-4
                        py-3
                        transition-all
                        duration-200
                        hover:bg-cyan-500/10
                      "
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className="text-cyan-400" />

                      <span
                        className={`
                            font-medium

                            ${active ? "text-cyan-400" : "text-white"}
                          `}
                      >
                        {item.name}
                      </span>
                    </div>

                    {active && <Check size={16} className="text-cyan-400" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {/* DESCRIPTION */}

      <div className="space-y-2">
        <label
          className="
            flex
            items-center
            gap-2
            text-sm
            font-semibold
          "
        >
          <FileText size={16} className="text-cyan-400" />
          Product Description
        </label>

        <textarea
          value={productDescription}
          onChange={(e) => onProductDescriptionChange?.(e.target.value)}
          placeholder="Jelaskan fitur utama, keunggulan, target market,
          manfaat, material, USP, CTA, dll...
          "
          className="
            h-40
            w-full
            resize-none
            rounded-2xl
            border
            border-slate-800
            bg-slate-900
            p-4
            leading-7
            outline-none
            transition-all
            focus:border-cyan-500
          "
        />
      </div>
    </div>
  );
}
