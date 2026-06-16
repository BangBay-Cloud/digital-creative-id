import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: ReactNode;
}

export default function Button({
  children,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`
        flex
        items-center
        justify-center
        gap-2
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        px-4
        py-2
        text-sm
        transition-all
        hover:border-cyan-500
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {icon}

      {children}
    </button>
  );
}
