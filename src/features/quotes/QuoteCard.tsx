import { useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { t } from "@/utilities/i18n";
import { CopyIcon, RefreshIcon, ShareIcon, CheckIcon } from "@/components/icons";
import { useQuote } from "@/features/quotes/useQuote";

/** True when running in Firefox, which doesn't support the Web Share API. */
function isFirefox(): boolean {
  return (
    typeof navigator !== "undefined" && /firefox/i.test(navigator.userAgent)
  );
}

/** The Share API is usable only when present and not on Firefox. */
function canShare(): boolean {
  return (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    !isFirefox()
  );
}

export function QuoteCard() {
  const frequency = useSettingsStore((state) => state.quotes.frequency);
  const hidden = useSettingsStore((state) => state.quotes.hidden);
  const { quote, refresh } = useQuote(frequency);
  const [copied, setCopied] = useState(false);
  const shareEnabled = canShare();

  if (hidden || !quote) return null;

  const shareText = `“${quote.quote}” — ${quote.author}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied; fail silently.
    }
  }

  async function handleShare() {
    try {
      await navigator.share({ text: shareText });
    } catch {
      // User dismissed the share sheet or sharing failed; ignore.
    }
  }

  const actionClass =
    "rounded-md p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white dark:text-black/70 dark:hover:bg-black/10 dark:hover:text-black";

  return (
    <div className="fixed bottom-4 left-4 p-3 z-30 flex animate-fade-in flex-row gap-4">
      <blockquote className="text-white drop-shadow-sm dark:text-black">
        <p className="text-xl leading-snug">
            “{quote.quote}”
            <span className="mt-1 text-m font-medium text-white/80 dark:text-black/70">
                &nbsp; — {quote.author}
            </span>
        </p>
      </blockquote>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={t("quotes.copy")}
          title={t("quotes.copy")}
          className={actionClass}
        >
          {copied ? (
            <CheckIcon className="h-4 w-4" />
          ) : (
            <CopyIcon className="h-4 w-4" />
          )}
        </button>

        {shareEnabled ? (
          <button
            type="button"
            onClick={handleShare}
            aria-label={t("quotes.share")}
            title={t("quotes.share")}
            className={actionClass}
          >
            <ShareIcon className="h-4 w-4" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={refresh}
          aria-label={t("quotes.refresh")}
          title={t("quotes.refresh")}
          className={actionClass}
        >
          <RefreshIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
