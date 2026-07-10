import { t } from "@/utilities/i18n";
import { Button } from "@/components/ui/button";
import { MenuIcon } from "@/components/icons";

interface HistoryButtonProps {
  onClick: () => void;
}

/** Burger-style trigger that opens the history drawer. */
export function HistoryButton({ onClick }: HistoryButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("history.open")}
      onClick={onClick}
      className="glass-panel rounded-full text-foreground-secondary transition-all duration-300 hover:scale-105"
    >
      <MenuIcon className="h-5 w-5" />
    </Button>
  );
}
