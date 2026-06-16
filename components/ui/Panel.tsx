import { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  className?: string;
}

export default function Panel({ children, className = "" }: PanelProps) {
  return (
    <div
      className={`
        flex
        flex-col
        rounded-xl
        border
        border-slate-800
        bg-slate-950
        ${className}
      `}
    >
      {children}
    </div>
  );
}
