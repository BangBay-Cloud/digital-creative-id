import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export default function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`
        w-full
        rounded-xl
        border
        border-slate-800
        bg-slate-950
        px-4
        py-3
        text-sm
        text-white
        placeholder:text-slate-500
        outline-none
        transition-all
        focus:border-cyan-500
        ${className}
      `}
    />
  );
}
