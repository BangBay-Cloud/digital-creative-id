"use client";

import {
  Box,
  Package,
  Tag,
  FileText,
} from "lucide-react";

interface ProductInfoProps {
  productName?: string;
  productCategory?: string;
  productDescription?: string;

  onProductNameChange?: (
    value: string
  ) => void;

  onProductCategoryChange?: (
    value: string
  ) => void;

  onProductDescriptionChange?: (
    value: string
  ) => void;
}

export default function ProductInfo({
  productName = "",
  productCategory = "",
  productDescription = "",

  onProductNameChange,
  onProductCategoryChange,
  onProductDescriptionChange,
}: ProductInfoProps) {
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
          Informasi ini akan digunakan AI untuk membuat
          storyboard yang lebih akurat.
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
          <Package
            size={16}
            className="text-cyan-400"
          />

          Product Name
        </label>

        <input
          type="text"
          value={productName}
          onChange={(e) =>
            onProductNameChange?.(
              e.target.value
            )
          }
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
          <Tag
            size={16}
            className="text-cyan-400"
          />

          Category
        </label>

        <select
          value={productCategory}
          onChange={(e) =>
            onProductCategoryChange?.(
              e.target.value
            )
          }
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
        >
          <option value="">
            Select Category
          </option>

          <option value="fashion">
            Fashion
          </option>

          <option value="beauty">
            Beauty
          </option>

          <option value="electronics">
            Electronics
          </option>

          <option value="home">
            Home Living
          </option>

          <option value="food">
            Food & Beverage
          </option>

          <option value="health">
            Health
          </option>

          <option value="other">
            Other
          </option>
        </select>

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
          <FileText
            size={16}
            className="text-cyan-400"
          />

          Product Description
        </label>

        <textarea
          value={productDescription}
          onChange={(e) =>
            onProductDescriptionChange?.(
              e.target.value
            )
          }
          placeholder="Jelaskan fitur utama, keunggulan, target market, manfaat, material, dll..."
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

      {/* INFO */}

      <div
        className="
          flex
          items-start
          gap-3
          rounded-2xl
          border
          border-cyan-500/20
          bg-cyan-500/5
          p-4
        "
      >
        <Box
          size={18}
          className="
            mt-0.5
            shrink-0
            text-cyan-400
          "
        />

        <div>

          <h3 className="font-semibold">
            AI Recommendation
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Semakin lengkap informasi produk,
            semakin detail storyboard, dialog,
            visual, dan CTA yang dihasilkan AI.
          </p>

        </div>

      </div>

    </div>
  );
}