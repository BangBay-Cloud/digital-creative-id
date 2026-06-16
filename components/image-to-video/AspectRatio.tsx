"use client";

//============== Import ==============//

import Select from "@/components/ui/Select";

//============== Types ==============//

interface AspectRatioProps {
  value: string;
  onChange: (value: string) => void;
}

//============== Component ==============//

export default function AspectRatio({ value, onChange }: AspectRatioProps) {
  return (
    <Select
      value={value}
      onChange={onChange}
      options={[
        {
          value: "9:16",
          label: "Portrait (9:16)",
        },
        {
          value: "4:5",
          label: "Portrait (4:5)",
        },
        {
          value: "1:1",
          label: "Square (1:1)",
        },
        {
          value: "16:9",
          label: "Landscape (16:9)",
        },
      ]}
    />
  );
}
