import { type MouseEvent, useState } from "react";
import type { ThumbnailGroup } from "@/utilities/types";
import { getMonogram } from "@/utilities/url";
import { t } from "@/utilities/i18n";
import { EditIcon, FolderIcon, TrashIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface GroupFolderTileProps {
  group: ThumbnailGroup;
  /** Base thumbnail size (px) so folders visually match shortcut tiles. */
  size: number;
  onOpen: (group: ThumbnailGroup) => void;
  onEdit: (group: ThumbnailGroup) => void;
  onDelete: (group: ThumbnailGroup) => void;
  // Drag-and-drop
  draggable?: boolean;
  isDragging?: boolean;
  isDropTarget?: boolean;
  insertAfter?: boolean;
  /** When true, highlights the tile as an "add into group" drop zone. */
  isDropIntoTarget?: boolean;
  onDragStart?: (id: string) => void;
  onDragOver?: (id: string, insertAfter: boolean) => void;
  onDrop?: (id: string) => void;
  onDragEnd?: () => void;
}

/** A single mini preview cell shown inside the folder squircle. */
function MiniPreview({ name, icon }: { name: string; icon?: string }) {
  return (
    <div className="flex items-center justify-center overflow-hidden rounded-[22%] bg-white/85 shadow-sm">
      {icon ? (
        <img
          src={icon}
          alt=""
          className="h-3/5 w-3/5 object-contain"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            const fallback = event.currentTarget
              .nextElementSibling as HTMLElement | null;
            if (fallback) fallback.style.display = "flex";
          }}
        />
      ) : null}
      <span
        className="h-full w-full items-center justify-center text-[0.6rem] font-bold leading-none text-slate-600"
        style={{ display: icon ? "none" : "flex" }}
      >
        {getMonogram(name)}
      </span>
    </div>
  );
}

export function GroupFolderTile({
  group,
  size,
  onOpen,
  onEdit,
  onDelete,
  draggable = false,
  isDragging = false,
  isDropTarget = false,
  insertAfter = false,
  isDropIntoTarget = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: GroupFolderTileProps) {
  const [hovered, setHovered] = useState(false);
  const previews = group.thumbnails.slice(0, 4);

  const stop = (fn: () => void) => (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    fn();
  };

  return (
    <button
      type="button"
      draggable={draggable}
      onClick={() => onOpen(group)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", group.id);
        const el = e.currentTarget;
        e.dataTransfer.setDragImage(el, el.offsetWidth / 2, el.offsetHeight / 2);
        onDragStart?.(group.id);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        const rect = e.currentTarget.getBoundingClientRect();
        onDragOver?.(group.id, e.clientX > rect.left + rect.width / 2);
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop?.(group.id);
      }}
      onDragEnd={() => onDragEnd?.()}
      aria-label={group.name}
      title={group.name}
      className={cn(
        "group relative flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/60",
        draggable && "cursor-grab active:cursor-grabbing select-none",
        isDragging && "opacity-30 scale-95",
        isDropTarget && !insertAfter && "shadow-[-3px_0_0_0_rgba(96,165,250,0.8)]",
        isDropTarget && insertAfter && "shadow-[3px_0_0_0_rgba(96,165,250,0.8)]",
        isDropIntoTarget && "ring-2 ring-green-400/80 ring-offset-1 ring-offset-transparent scale-110",
      )}
      style={{ width: size + 24 }}
    >
      {/* Folder squircle with a 2×2 preview grid — matches thumbnail footprint */}
      <div
        className="flex items-center justify-center rounded-[26%] border border-white/25 bg-white/15 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:bg-white/25 group-hover:shadow-2xl group-hover:ring-1 group-hover:ring-white/50"
        style={{ width: size, height: size, padding: size * 0.12 }}
      >
        {previews.length > 0 ? (
          <div
            className="grid h-full w-full grid-cols-2 grid-rows-2"
            style={{ gap: size * 0.06 }}
          >
            {previews.map((thumbnail) => (
              <MiniPreview
                key={thumbnail.id}
                name={thumbnail.name}
                icon={thumbnail.icon}
              />
            ))}
            {/* Pad empty cells so a folder with <4 items keeps the grid shape */}
            {Array.from({ length: 4 - previews.length }).map((_, index) => (
              <div key={`empty-${index}`} className="rounded-[22%] bg-white/10" />
            ))}
          </div>
        ) : (
          <FolderIcon
            className="text-white/70"
            style={{ width: size * 0.42, height: size * 0.42 }}
          />
        )}
      </div>

      <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-white drop-shadow-md">
        {group.name}
      </span>

      {/* Hover actions: rename / delete the group */}
      {hovered ? (
        <div className="absolute right-1 top-1 flex gap-1">
          <span
            role="button"
            tabIndex={0}
            onClick={stop(() => onEdit(group))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") stop(() => onEdit(group))(e as unknown as MouseEvent);
            }}
            aria-label={t("groups.editName")}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
          >
            <EditIcon className="h-3.5 w-3.5" />
          </span>
          <span
            role="button"
            tabIndex={0}
            onClick={stop(() => onDelete(group))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") stop(() => onDelete(group))(e as unknown as MouseEvent);
            }}
            aria-label={t("groups.delete")}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-red-500/80"
          >
            <TrashIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      ) : null}
    </button>
  );
}
