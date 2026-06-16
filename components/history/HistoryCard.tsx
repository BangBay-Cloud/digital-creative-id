import {
  Clock3,
  Sparkles,
} from "lucide-react";

interface HistoryCardProps {
  model: string;
  prompt: string;
  createdAt: string;
  token: number;
}

export default function HistoryCard({
  model,
  prompt,
  createdAt,
  token,
}: HistoryCardProps) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-lg
        border
        border-slate-800
        bg-slate-950
        transition-all
        duration-300
        hover:border-cyan-500/40
        hover:shadow-[0_0_25px_rgba(6,182,212,.08)]
        cursor-pointer
      "
    >
      {/* PREVIEW */}

      <div
        className="
          flex
          aspect-square
          items-center
          justify-center
          border-b
          border-slate-800
          bg-slate-900
        "
      >
        <Sparkles
          size={40}
          className="
            text-slate-700
            transition-all
            duration-300
            group-hover:text-cyan-400
          "
        />
      </div>

      {/* CONTENT */}

      <div className="p-4">

        <h3
          className="
            truncate
            text-lg
            font-semibold
            text-white
          "
        >
          {model}
        </h3>

        <p
          className="
            mt-2
            line-clamp-2
            text-sm
            text-slate-400
          "
        >
          {prompt}
        </p>

        <div
          className="
            mt-4
            flex
            items-center
            justify-between
          "
        >
          <div
            className="
              flex
              items-center
              gap-2
              text-xs
              text-slate-500
            "
          >
            <Clock3 size={13} />

            <span>
              {createdAt}
            </span>
          </div>

          <span
            className="
              rounded-full
              border
              border-cyan-500/20
              bg-cyan-500/10
              px-3
              py-1
              text-xs
              font-medium
              text-cyan-400
            "
          >
            {token} Token
          </span>

        </div>

      </div>
    </div>
  );
}