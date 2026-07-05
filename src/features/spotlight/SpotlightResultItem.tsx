import { useEffect, useRef, type ComponentType, type SVGProps } from "react";
import {
  CalculatorIcon,
  CodeIcon,
  CommandIcon,
  CurrencyIcon,
  GlobeIcon,
  MapPinIcon,
  PlayIcon,
  SearchIcon,
  ShoppingCartIcon,
  SparklesIcon,
} from "@/components/icons";
import type { SpotlightIconKey, SpotlightOption } from "./types";

const ICONS: Record<SpotlightIconKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: CodeIcon,
  youtube: PlayIcon,
  maps: MapPinIcon,
  amazon: ShoppingCartIcon,
  globe: GlobeIcon,
  bing: GlobeIcon,
  google: SearchIcon,
  ai: SparklesIcon,
  calc: CalculatorIcon,
  currency: CurrencyIcon,
  command: CommandIcon,
  search: SearchIcon,
};

interface SpotlightResultItemProps {
  option: SpotlightOption;
  active: boolean;
  onSelect: () => void;
  onHover: () => void;
}

export function SpotlightResultItem({
  option,
  active,
  onSelect,
  onHover,
}: SpotlightResultItemProps) {
  const ref = useRef<HTMLLIElement>(null);
  const Icon = ICONS[option.icon] ?? SearchIcon;

  useEffect(() => {
    if (active) {
      ref.current?.scrollIntoView({ block: "nearest" });
    }
  }, [active]);

  return (
    <li
      ref={ref}
      id={option.id}
      role="option"
      aria-selected={active}
      onMouseEnter={onHover}
      onMouseDown={(event) => {
        // Prevent the input from losing focus before the click is handled.
        event.preventDefault();
        onSelect();
      }}
      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
        active ? "bg-slate-900/[0.08]" : "hover:bg-slate-900/[0.05]"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
          active ? "bg-slate-900 text-white" : "bg-slate-900/[0.06] text-slate-700"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-medium text-slate-800">{option.title}</span>
        {option.subtitle ? (
          <span className="truncate text-xs text-slate-600">{option.subtitle}</span>
        ) : null}
      </span>

      {option.hint ? (
        <span className="shrink-0 rounded-md bg-slate-900/[0.06] px-2 py-1 text-[11px] font-medium text-slate-600">
          {option.hint}
        </span>
      ) : null}
    </li>
  );
}
