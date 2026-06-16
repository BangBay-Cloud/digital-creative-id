"use client";

import Select from "@/components/ui/Select";

export default function ModelSelector() {
  return (
    <Select
      defaultValue="kling-3-motion"
      options={[
        {
          value: "kling-3-motion",
          label: "Kling 3.0 Motion Control",
        },
        {
          value: "kling-2.1",
          label: "Kling 2.1",
        },
        {
          value: "hailuo-motion",
          label: "Hailuo Motion",
        },
        {
          value: "veo-motion",
          label: "Google Veo Motion",
        },
        {
          value: "wan-motion",
          label: "Wan Motion",
        },
      ]}
    />
  );
}
