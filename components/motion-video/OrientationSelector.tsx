"use client";

import Select from "@/components/ui/Select";

export default function OrientationSelector() {
  return (
    <Select
      defaultValue="video"
      options={[
        {
          value: "video",
          label: "Follow Reference Video",
        },
        {
          value: "image",
          label: "Follow Reference Image",
        },
        {
          value: "balanced",
          label: "Balanced",
        },
      ]}
    />
  );
}
