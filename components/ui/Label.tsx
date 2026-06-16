interface LabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function Label({ children, className = "" }: LabelProps) {
  return (
    <label
      className={`
        mb-2
        block
        text-sm
        font-medium
        text-white
        ${className}
      `}
    >
      {children}
    </label>
  );
}
