import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { openInSameTab } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { useSpotlight } from "./useSpotlight";
import { SpotlightInput } from "./SpotlightInput";
import { SpotlightResults } from "./SpotlightResults";
import { SpotlightFooter } from "./SpotlightFooter";
import type { SpotlightOption } from "./types";

function isMacPlatform(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
    navigator.platform ??
    "";
  return /mac/i.test(platform);
}

interface SpotlightProps {
  /** Notifies the parent when the spotlight is engaged (for the dim overlay). */
  onActiveChange?: (active: boolean) => void;
}

export function Spotlight({ onActiveChange }: SpotlightProps) {
  const { input, setInput, open, setOpen, options, activeIndex, setActiveIndex, moveActive } =
    useSpotlight();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const [status, setStatus] = useState<string | null>(null);
  const shortcutLabel = useMemo(() => (isMacPlatform() ? "⌘K" : "Ctrl K"), []);

  const showList = open && options.length > 0;
  const activeId = showList ? options[activeIndex]?.id : undefined;

  const close = useCallback(() => {
    setOpen(false);
    setStatus(null);
    inputRef.current?.blur();
  }, [setOpen]);

  // Keep the page dim ("lights off") in sync with the engaged state.
  useEffect(() => {
    onActiveChange?.(open);
  }, [open, onActiveChange]);

  // Focus the input on mount so a new tab lands here and Cmd/Ctrl+K is catchable
  // (keystrokes can only be captured while the page — not the omnibox — has focus).
  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  // Global Cmd/Ctrl+K focuses the spotlight and turns the "lights off".
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  // Clicking anywhere outside the panel closes it.
  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        close();
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open, close]);

  const activate = useCallback(
    async (option?: SpotlightOption) => {
      if (!option) {
        return;
      }
      if (option.type === "prefill") {
        setInput(option.value);
        setStatus(null);
        inputRef.current?.focus();
        return;
      }
      if (option.copyValue) {
        try {
          await navigator.clipboard.writeText(option.copyValue);
          setStatus(t("spotlight.copied"));
        } catch {
          setStatus(t("spotlight.copyFailed"));
        }
        return;
      }
      if (option.url) {
        openInSameTab(option.url);
      }
    },
    [setInput]
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setOpen(true);
        moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActive(-1);
        break;
      case "Enter":
        event.preventDefault();
        void activate(options[activeIndex]);
        break;
      case "Tab":
        if (options[activeIndex]?.type === "prefill") {
          event.preventDefault();
          void activate(options[activeIndex]);
        }
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
      default:
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto transition-[width] duration-300 ease-out ${
        open ? "w-full max-w-[60vw]" : "w-full max-w-3xl"
      }`}
    >
      <div
        className={`glass-panel rounded-2xl p-2 transition-all duration-300 ${
          open ? "glass-panel-focus" : "hover:-translate-y-0.5"
        }`}
        role="search"
      >
        <div className="flex items-center gap-2">
          <SpotlightInput
            ref={inputRef}
            value={input}
            onChange={(value) => {
              setInput(value);
              setStatus(null);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            onClick={() => setOpen(true)}
            expanded={showList}
            activeId={activeId}
            listboxId={listboxId}
          />
          <kbd className="mr-1 hidden shrink-0 rounded-md border border-border bg-surface-hover px-2 py-1 font-sans text-xs font-medium text-foreground-secondary sm:inline-block">
            {shortcutLabel}
          </kbd>
        </div>

        {showList ? (
          <>
            <SpotlightResults
              id={listboxId}
              options={options}
              activeIndex={activeIndex}
              onSelect={(option) => void activate(option)}
              onHover={setActiveIndex}
            />
            <SpotlightFooter status={status} />
          </>
        ) : null}
      </div>
    </div>
  );
}
