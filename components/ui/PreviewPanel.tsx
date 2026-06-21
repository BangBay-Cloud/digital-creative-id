interface PreviewPanelProps {
  title: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export default function PreviewPanel({
  title,
  icon,
  action,
  children,
  className = "",
}: PreviewPanelProps) {
  return (
    <div
      className={`
        sticky
        top-0
        flex
        h-[calc(100vh-112px)]
        w-full
        flex-col
        overflow-hidden
        rounded-xl
        border
        border-slate-800
        bg-slate-950
        ${className}
      `}
    >
      <div
        className="
          flex
          h-20
          items-center
          justify-between
          border-b
          border-slate-800
          px-6
        "
      >
        <div className="flex items-center gap-4">
          {icon}

          <h2 className="text-xl font-bold">{title}</h2>
        </div>

        {action}
      </div>

      <div
        className="
    min-h-0
    flex-1
    overflow-hidden
    p-5
  "
      >
        {children}
      </div>
    </div>
  );
}
