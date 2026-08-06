import { type MouseEvent, useState } from "react";
import type { Thumbnail } from "@/utilities/types";
import { openInSameTab } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { ThumbnailIcon } from "@/features/thumbnails/ThumbnailIcon";
import { EditIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface ThumbnailItemProps {
  thumbnail: Thumbnail;
  size: number;
  onEdit: (thumbnail: Thumbnail) => void;
  // Drag-and-drop
  draggable?: boolean;
  isDragging?: boolean;
  isDropTarget?: boolean;
  insertAfter?: boolean;
  onDragStart?: (id: string) => void;
  onDragOver?: (id: string, insertAfter: boolean) => void;
  onDrop?: (id: string) => void;
  onDragEnd?: () => void;
}

export function ThumbnailItem({
  thumbnail,
  size,
  onEdit,
  draggable = false,
  isDragging = false,
  isDropTarget = false,
  insertAfter = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: ThumbnailItemProps) {
  const [hovered, setHovered] = useState(false);

  const handleEdit = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    onEdit(thumbnail);
  };

  return (
    <a
      href={thumbnail.url}
      draggable={draggable}
      onClick={(event) => {
        event.preventDefault();
        openInSameTab(thumbnail.url);
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", thumbnail.id);
        // Use the whole tile as the drag ghost, not just the inner favicon img.
        const el = e.currentTarget;
        e.dataTransfer.setDragImage(el, el.offsetWidth / 2, el.offsetHeight / 2);
        onDragStart?.(thumbnail.id);
      }}
      onDragOver={(e) => {
        if (!draggable) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        const rect = e.currentTarget.getBoundingClientRect();
        onDragOver?.(thumbnail.id, e.clientX > rect.left + rect.width / 2);
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop?.(thumbnail.id);
      }}
      onDragEnd={() => onDragEnd?.()}
      className={cn(
        "group relative flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-foreground-inverse/60",
        draggable && "cursor-grab active:cursor-grabbing select-none",
        isDragging && "opacity-30 scale-95",
        isDropTarget && !insertAfter && "shadow-[-3px_0_0_0_rgba(96,165,250,0.8)]",
        isDropTarget && insertAfter && "shadow-[3px_0_0_0_rgba(96,165,250,0.8)]",
      )}
      style={{ width: size + 24 }}
      title={thumbnail.name}
    >
      <ThumbnailIcon name={thumbnail.name} icon={thumbnail.icon} size={size} />
      <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-foreground-inverse drop-shadow-md">
        {thumbnail.name}
      </span>

      {hovered && !isDragging ? (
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
