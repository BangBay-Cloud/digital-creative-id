"use client";

//============== Types ==============//

interface PromptBoxProps {
  value: string;
  onChange: (value: string) => void;
}

//============== Component ==============//

export default function PromptBox({ value, onChange }: PromptBoxProps) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Contoh: seekor kucing lucu mengenakan kacamata hitam, seni digital"
      className="
        min-h-28
        w-full
        resize-y
        rounded-lg
        border
        border-slate-800
        bg-slate-950
        p-4
        text-white
        placeholder:text-slate-500
        outline-none
        focus:border-cyan-500
      "
    />
  );
}
