"use client";

//============== Import ==============//

import { AIModel, ModelId } from "@/types/model";
import Select from "@/components/ui/Select";

//============== Types ==============//

interface ModelSelectorProps {
  models: AIModel[];
  value: ModelId;
  onChange: (value: ModelId) => void;
}

//============== Component ==============//

export default function ModelSelector({
  models,
  value,
  onChange,
}: ModelSelectorProps) {
  return (
    <Select
      value={value}
      onChange={(selectedValue) => onChange(selectedValue as ModelId)}
      options={models.map((model) => ({
        value: model.id,
        label: `${model.name} (${model.cost} Token)`,
      }))}
    />
  );
}
