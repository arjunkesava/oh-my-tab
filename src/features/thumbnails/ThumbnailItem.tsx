import { type MouseEvent, useState } from "react";
import type { Thumbnail } from "@/utilities/types";
import { openInSameTab } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { ThumbnailIcon } from "@/features/thumbnails/ThumbnailIcon";
import { EditIcon } from "@/components/icons";

interface ThumbnailItemProps {
  thumbnail: Thumbnail;
  size: number;
  onEdit: (thumbnail: Thumbnail) => void;
}

export function ThumbnailItem({ thumbnail, size, onEdit }: ThumbnailItemProps) {
  const [hovered, setHovered] = useState(false);

  const handleEdit = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    onEdit(thumbnail);
  };

  return (
    <a
      href={thumbnail.url}
      onClick={(event) => {
        event.preventDefault();
        openInSameTab(thumbnail.url);
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-foreground-inverse/60"
      style={{ width: size + 24 }}
      title={thumbnail.name}
    >
      <ThumbnailIcon name={thumbnail.name} icon={thumbnail.icon} size={size} />
      <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-foreground-inverse drop-shadow-md">
        {thumbnail.name}
      </span>

      {hovered ? (
        <button
          type="button"
          onClick={handleEdit}
          aria-label={t("customThumbnail.editTitle")}
          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-overlay/60 text-foreground-inverse opacity-0 transition group-hover:opacity-100"
        >
          <EditIcon className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </a>
  );
}
