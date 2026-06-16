interface FormSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function FormSection({ title, children }: FormSectionProps) {
  return (
    <div>
      <div
        className="
          mb-2
          block
          text-sm
          font-medium
          text-white
        "
      >
        {title}
      </div>

      {children}
    </div>
  );
}
