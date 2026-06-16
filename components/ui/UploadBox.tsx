import { ReactNode } from "react";

interface UploadBoxProps {
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function UploadBox({
  children,
  className = "",
  onClick,
}: UploadBoxProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
  flex
  min-h-52
  w-full
  flex-col
  items-center
  justify-center
  gap-4
  rounded-xl
  border-2
  border-dashed
  border-slate-700
  bg-slate-900
  p-6
  transition-all
  hover:border-cyan-500
  ${className}
`}
    >
      {children}
    </button>
  );
}
