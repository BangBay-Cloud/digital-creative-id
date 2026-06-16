"use client";

//============== Import ==============//

//============== Constant ==============//

const MAX_CHAR = 2000;

//============== Types ==============//

interface PromptBoxProps {
  value: string;
  onChange: (value: string) => void;
}

//============== Component ==============//

export default function PromptBox({ value, onChange }: PromptBoxProps) {
  return (
    <div className="w-full">
      <textarea
        value={value}
        onChange={(event) => {
          if (event.target.value.length <= MAX_CHAR) {
            onChange(event.target.value);
          }
        }}
        placeholder="Contoh: kamera perlahan melakukan push-in, subjek tersenyum natural, cahaya matahari lembut dari samping, gerakan rambut mengikuti angin, cinematic, high quality, 4K."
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
          focus:border-cyan-500
          outline-none
        "
      />

      <div
        className="
          mt-2
          flex
          justify-end
        "
      >
        <span
          className="
            text-xs
            text-slate-500
          "
        >
          {value.length} / {MAX_CHAR}
        </span>
      </div>
    </div>
  );
}
