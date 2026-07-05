import { SpotlightResultItem } from "./SpotlightResultItem";
import { t } from "@/utilities/i18n";
import type { SpotlightOption } from "./types";

interface SpotlightResultsProps {
  id: string;
  options: SpotlightOption[];
  activeIndex: number;
  onSelect: (option: SpotlightOption) => void;
  onHover: (index: number) => void;
}

export function SpotlightResults({
  id,
  options,
  activeIndex,
  onSelect,
  onHover,
}: SpotlightResultsProps) {
  return (
    <ul
      id={id}
      role="listbox"
      aria-label={t("spotlight.listboxLabel")}
      className="mt-2 max-h-[22rem] overflow-y-auto p-1"
    >
      {options.map((option, index) => (
        <SpotlightResultItem
          key={option.id}
          option={option}
          active={index === activeIndex}
          onSelect={() => onSelect(option)}
          onHover={() => onHover(index)}
        />
      ))}
    </ul>
  );
}
