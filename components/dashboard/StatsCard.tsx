import { ArrowUpRight } from "lucide-react";

type StatsCardProps = {
  title: string;

  value: string | number;

  subtitle?: string;

  today?: number;

  footerLabel?: string;
  footerValue?: string;

  progress?: number;
};

export default function StatsCard({
  title,
  value,
  subtitle,
  today,
  footerLabel,
  footerValue,
  progress = 100,
}: StatsCardProps) {
  const isModelCard = title === "ALL MODEL";

  return (
    <div
      className="
        relative
        flex
        min-h-70
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
        p-7
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-500
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-8
          -top-8
          h-28
          w-28
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      {/* Header */}

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p
            className={`
              text-xs
              uppercase
              tracking-[0.3em]
              ${isModelCard ? "text-green-400" : "text-slate-500"}
            `}
          >
            {title}
          </p>

          <h2
            className={`
              mt-4
              text-5xl
              leading-none
              font-bold
              ${isModelCard ? "text-green-400" : "text-white"}
            `}
          >
            {value}
          </h2>
        </div>

        <div
          className="
            -mt-4
            translate-x-4
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            border
            border-cyan-500/30
            bg-cyan-500/10
          "
        >
          <ArrowUpRight size={20} className="text-cyan-400" />
        </div>
      </div>

      {/* Body */}

      <div className="relative z-10 mt-4">
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}

        {today !== undefined && (
          <p className="mt-2 text-sm font-medium text-cyan-400">
            +{today} Generate Today
          </p>
        )}
      </div>

      {/* Spacer */}

      <div className="flex-1" />

      {/* Footer */}

      <div className="relative z-10">
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="
              h-full
              rounded-full
              bg-cyan-500
              transition-all
              duration-500
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div
          className="
            mt-2
            flex
            items-center
            justify-between
            text-xs
            text-slate-500
          "
        >
          <span>{footerLabel}</span>

          <span className="font-normal text-slate-300">{footerValue}</span>
        </div>
      </div>
    </div>
  );
}
