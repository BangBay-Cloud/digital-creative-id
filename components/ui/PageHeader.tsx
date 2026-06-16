import { ReactNode } from "react";

interface PageHeaderProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function PageHeader({
  icon,
  title,
  description,
}: PageHeaderProps) {
  return (
    <div
      className="
        flex
        h-20
        items-center
        border-b
        border-slate-800
        px-6
      "
    >
      <div className="flex items-center gap-4">
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-cyan-500/10
            text-cyan-400
          "
        >
          {icon}
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">{title}</h1>

          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
    </div>
  );
}
