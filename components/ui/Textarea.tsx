import { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export default function Textarea({ className = "", ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      className={`
        w-full
        resize-none
        rounded-xl
        border
        border-slate-800
        bg-slate-950
        p-4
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
