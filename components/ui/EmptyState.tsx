import { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function EmptyState({
  icon,
  title,
  description,
}: EmptyStateProps) {
  return (
    <div
      className="
        flex
        h-full
        min-h-38.75
        w-full
        flex-col
        items-center
        justify-center
        rounded-xl
        border
        border-slate-800
        bg-slate-950
      "
    >
      <div
        className="
          flex
          h-28
          w-28
          items-center
          justify-center
          rounded-xl
          border
          border-dashed
          border-slate-700
          bg-slate-900
        "
      >
        {icon}
      </div>

      <h2 className="mt-6 text-xl font-bold">{title}</h2>

      <p
        className="
          mt-2
          max-w-sm
          text-center
          text-sm
          text-slate-500
        "
      >
        {description}
      </p>
    </div>
  );
}
