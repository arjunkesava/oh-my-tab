import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import {
  CalculatorIcon,
  ClockIcon,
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
  history: ClockIcon,
};

/**
 * Displays a URL truncated with "…" at rest.
 * When the text overflows, hovering the parent (group) slides it left
 * to reveal the full URL, then snaps back on mouse-leave.
 */
function UrlLabel({ url }: { url: string }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [slideOffset, setSlideOffset] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (container && text) {
      setSlideOffset(Math.max(0, text.scrollWidth - container.clientWidth));
    }
  }, [url]);

  const hasOverflow = slideOffset > 0;

  return (
    <span ref={containerRef} className="relative block overflow-hidden">
      {/* Truncated display — visible at rest, fades on hover when text overflows */}
      <span
        className={`block truncate text-xs text-foreground-muted transition-opacity duration-150 ${
          hasOverflow ? "group-hover:opacity-0" : ""
        }`}
      >
        {url}
      </span>

      {/* Full-width text — always in DOM for measurement; animates on hover */}
      <span
        ref={textRef}
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 whitespace-nowrap text-xs text-foreground-muted transition-opacity duration-150 ${
          hasOverflow
            ? "opacity-0 group-hover:opacity-100 group-hover:animate-url-slide"
            : "invisible"
        }`}
        style={
          hasOverflow
            ? ({ "--url-slide-offset": `-${slideOffset}px` } as React.CSSProperties)
            : undefined
        }
      >
        {url}
      </span>
    </span>
  );
}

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
      className={`group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
        active ? "bg-surface-active" : "hover:bg-surface-hover"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
          active ? "bg-primary text-primary-foreground" : "bg-surface-hover text-foreground-secondary"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-medium text-foreground">{option.title}</span>
        {option.urlLabel ? <UrlLabel url={option.urlLabel} /> : null}
        {option.subtitle ? (
          <span className="truncate text-xs text-foreground-muted">{option.subtitle}</span>
        ) : null}
      </span>

      {option.hint ? (
        <span className="shrink-0 rounded-md bg-surface-hover px-2 py-1 text-[11px] font-medium text-foreground-muted">
          {option.hint}
        </span>
      ) : null}
    </li>
  );
}
