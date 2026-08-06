import { useState } from "react";
import type { Thumbnail } from "@/utilities/types";
import { useSettingsStore } from "@/store/useSettingsStore";
import { t } from "@/utilities/i18n";
import { ThumbnailItem } from "@/features/thumbnails/ThumbnailItem";
import { CustomThumbnailModal } from "@/features/thumbnails/CustomThumbnailModal";
import { PlusIcon } from "@/components/icons";

export function ThumbnailGrid() {
  const thumbnails = useSettingsStore((state) => state.thumbnails);
  const reorderThumbnails = useSettingsStore((state) => state.reorderThumbnails);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Thumbnail | null>(null);

  // Drag state
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [insertAfter, setInsertAfter] = useState(false);

  const allowReposition = thumbnails.allowReposition;

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (thumbnail: Thumbnail) => {
    setEditing(thumbnail);
    setModalOpen(true);
  };

  const handleDragStart = (id: string) => {
    setDragId(id);
    setDragOverId(null);
  };

  const handleDragOver = (id: string, after: boolean) => {
    if (id === dragId) return;
    setDragOverId(id);
    setInsertAfter(after);
  };

  const handleDrop = (id: string) => {
    if (!dragId || dragId === id) {
      setDragId(null);
      setDragOverId(null);
      return;
    }
    const list = thumbnails.list;
    const fromIndex = list.findIndex((t) => t.id === dragId);
    if (fromIndex === -1) { setDragId(null); setDragOverId(null); return; }

    const newList = [...list];
    const [moved] = newList.splice(fromIndex, 1);
    const toIndex = newList.findIndex((t) => t.id === id);
    if (toIndex === -1) { setDragId(null); setDragOverId(null); return; }

    newList.splice(insertAfter ? toIndex + 1 : toIndex, 0, moved);
    reorderThumbnails(newList);
    setDragId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDragId(null);
    setDragOverId(null);
  };

  // Constrain the row width so it wraps at exactly `columns` items.
  const itemWidth = thumbnails.size + 24;
  const rowMaxWidth =
    thumbnails.columns * itemWidth + (thumbnails.columns - 1) * thumbnails.gap;

  return (
    <>
      <div
        className="mx-auto flex flex-wrap justify-center"
        style={{
          gap: thumbnails.gap,
          maxWidth: `min(90vw, ${rowMaxWidth}px)`,
        }}
      >
        {thumbnails.list.map((thumbnail) => (
          <ThumbnailItem
            key={thumbnail.id}
            thumbnail={thumbnail}
            size={thumbnails.size}
            onEdit={openEdit}
            draggable={allowReposition}
            isDragging={dragId === thumbnail.id}
            isDropTarget={dragOverId === thumbnail.id}
            insertAfter={insertAfter}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
          />
        ))}

        {!thumbnails.hideAddButton && <button
          type="button"
          onClick={openAdd}
          aria-label={t("thumbnails.add")}
          title={t("thumbnails.add")}
          className="group flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-foreground-inverse/60"
          style={{ width: thumbnails.size + 24 }}
        >
          <span
            className="flex items-center justify-center rounded-2xl border-2 border-dashed border-foreground-inverse/50 bg-foreground-inverse/5 text-foreground-inverse/80 backdrop-blur-sm transition-all duration-300 group-hover:border-foreground-inverse/80 group-hover:bg-foreground-inverse/15 group-hover:text-foreground-inverse"
            style={{ width: thumbnails.size, height: thumbnails.size }}
          >
            <PlusIcon className="h-6 w-6" />
          </span>
          <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-foreground-inverse drop-shadow-md">
            {t("thumbnails.add")}
          </span>
        </button>}
      </div>

      <CustomThumbnailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        editing={editing}
      />
    </>
  );
}
