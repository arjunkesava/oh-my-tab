import { forwardRef, type KeyboardEvent } from "react";
import { Input } from "@/components/ui/input";
import { CommandIcon } from "@/components/icons";
import { t } from "@/utilities/i18n";

interface SpotlightInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  onClick: () => void;
  expanded: boolean;
  activeId?: string;
  listboxId: string;
}

export const SpotlightInput = forwardRef<HTMLInputElement, SpotlightInputProps>(
  function SpotlightInput(
    { value, onChange, onKeyDown, onClick, expanded, activeId, listboxId },
    ref
  ) {
    return (
      <div className="flex flex-1 items-center gap-2 pl-3">
        <CommandIcon className="h-5 w-5 shrink-0 text-foreground-secondary" aria-hidden="true" />
        <Input
          ref={ref}
          type="text"
          role="combobox"
          aria-expanded={expanded}
          aria-controls={listboxId}
          aria-activedescendant={expanded ? activeId : undefined}
          aria-autocomplete="list"
          aria-label={t("spotlight.ariaLabel")}
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          onClick={onClick}
          placeholder={t("spotlight.placeholder")}
          className="border-0 bg-transparent text-base text-foreground shadow-none placeholder:text-foreground-muted focus-visible:ring-0"
        />
      </div>
    );
  }
);
