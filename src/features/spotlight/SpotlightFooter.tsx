import { ArrowUpDownIcon, CornerDownLeftIcon } from "@/components/icons";
import { t } from "@/utilities/i18n";

interface SpotlightFooterProps {
  status: string | null;
}

/** A small legend of the available keyboard interactions, plus copy status. */
export function SpotlightFooter({ status }: SpotlightFooterProps) {
  return (
    <div className="mt-1 flex items-center justify-between gap-3 border-t border-border-subtle px-3 pt-2 pb-1">
      <p className="text-xs text-foreground-muted" role="status" aria-live="polite">
        {status}
      </p>
      <ul className="flex items-center gap-3 text-xs text-foreground-muted">
        <li className="flex items-center gap-1.5">
          <ArrowUpDownIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {t("spotlight.hint.navigate")}
        </li>
        <li className="flex items-center gap-1.5">
          <CornerDownLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {t("spotlight.hint.select")}
        </li>
        <li className="flex items-center gap-1.5">
          <kbd className="rounded border border-border bg-surface-hover px-1.5 py-0.5 font-sans text-[10px] font-medium">
            Esc
          </kbd>
          {t("spotlight.hint.close")}
        </li>
      </ul>
    </div>
  );
}
