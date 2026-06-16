"use client";

//============== Import ==============//

import Select from "@/components/ui/Select";

//============== Types ==============//

interface DurationSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

//============== Component ==============//

export default function DurationSelector({
  value,
  onChange,
}: DurationSelectorProps) {
  return (
    <Select
      value={String(value)}
      onChange={(selectedValue) => onChange(Number(selectedValue))}
      options={[
        {
          value: "5",
          label: "5 Seconds (20 Token)",
        },
        {
          value: "8",
          label: "8 Seconds (30 Token)",
        },
        {
          value: "10",
          label: "10 Seconds (40 Token)",
        },
        {
          value: "15",
          label: "15 Seconds (60 Token)",
        },
      ]}
    />
  );
}
