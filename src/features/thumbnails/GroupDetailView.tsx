import { useEffect, useRef, useState } from "react";
import type {
  Thumbnail,
  ThumbnailGroup,
  ThumbnailSettings,
} from "@/utilities/types";
import { useSettingsStore } from "@/store/useSettingsStore";
import { t } from "@/utilities/i18n";
import { ThumbnailItem } from "@/features/thumbnails/ThumbnailItem";
import { CustomThumbnailModal } from "@/features/thumbnails/CustomThumbnailModal";
import {
  CheckIcon,
  ChevronLeftIcon,
  CloseIcon,
  EditIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/icons";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface GroupDetailViewProps {
  group: ThumbnailGroup;
  thumbnailSettings: ThumbnailSettings;
  /** Navigate back to the folders overview. */
  onBack: () => void;
  /** When true the name input opens immediately (opened via rename action). */
  startRenaming?: boolean;
}

export function GroupDetailView({
  group,
  thumbnailSettings,
  onBack,
  startRenaming = false,
}: GroupDetailViewProps) {
  const updateGroup = useSettingsStore((s) => s.updateGroup);
  const removeGroup = useSettingsStore((s) => s.removeGroup);
  const addThumbnailToGroup = useSettingsStore((s) => s.addThumbnailToGroup);
  const updateThumbnailInGroup = useSettingsStore((s) => s.updateThumbnailInGroup);
  const removeThumbnailFromGroup = useSettingsStore((s) => s.removeThumbnailFromGroup);
  const reorderThumbnailsInGroup = useSettingsStore((s) => s.reorderThumbnailsInGroup);

  const [isEditingName, setIsEditingName] = useState(startRenaming);
  const [nameValue, setNameValue] = useState(group.name);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingThumbnail, setEditingThumbnail] = useState<Thumbnail | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Drag state for reordering within the group
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [insertAfter, setInsertAfter] = useState(false);

  const allowReposition = thumbnailSettings.allowReposition;

  useEffect(() => {
    if (!isEditingName) setNameValue(group.name);
  }, [group.name, isEditingName]);

  useEffect(() => {
    if (isEditingName) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditingName]);

  const commitName = () => {
    const trimmed = nameValue.trim();
    if (trimmed && trimmed !== group.name) {
      updateGroup(group.id, { name: trimmed });
    } else {
      setNameValue(group.name);
    }
    setIsEditingName(false);
  };

  const cancelName = () => {
    setNameValue(group.name);
    setIsEditingName(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") commitName();
    if (e.key === "Escape") cancelName();
  };

  const openAdd = () => {
    setEditingThumbnail(null);
    setModalOpen(true);
  };

  const openEdit = (thumbnail: Thumbnail) => {
    setEditingThumbnail(thumbnail);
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
    const list = group.thumbnails;
    const fromIndex = list.findIndex((t) => t.id === dragId);
    if (fromIndex === -1) { setDragId(null); setDragOverId(null); return; }

    const newList = [...list];
    const [moved] = newList.splice(fromIndex, 1);
    const toIndex = newList.findIndex((t) => t.id === id);
    if (toIndex === -1) { setDragId(null); setDragOverId(null); return; }

    newList.splice(insertAfter ? toIndex + 1 : toIndex, 0, moved);
    reorderThumbnailsInGroup(group.id, newList);
    setDragId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDragId(null);
    setDragOverId(null);
  };

  const itemWidth = thumbnailSettings.size + 24;
  const rowMaxWidth =
    thumbnailSettings.columns * itemWidth +
    (thumbnailSettings.columns - 1) * thumbnailSettings.gap;

  return (
    <div className="space-y-6">
      {/* ── Detail header: back • name • actions ─────────────── */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("groups.back")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        {isEditingName ? (
          <div className="flex items-center gap-2">
            <Input
              ref={inputRef}
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={commitName}
              className="h-9 max-w-[240px] border-white/30 bg-white/10 text-base font-semibold text-white placeholder:text-white/40 focus-visible:ring-white/40"
              aria-label={t("groups.editName")}
            />
            <button
              type="button"
              onClick={commitName}
              className="rounded p-1 text-white/70 transition hover:text-white"
              aria-label="Save group name"
            >
              <CheckIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={cancelName}
              className="rounded p-1 text-white/70 transition hover:text-white"
              aria-label="Cancel rename"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="group/title flex items-center gap-2">
            <h2 className="text-lg font-semibold text-white drop-shadow-sm">
              {group.name}
            </h2>
            <span className="text-sm text-white/50">
              {group.thumbnails.length}
            </span>
            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover/title:opacity-100">
              <button
                type="button"
                onClick={() => setIsEditingName(true)}
                aria-label={t("groups.editName")}
                className="rounded p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <EditIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteOpen(true)}
                aria-label={t("groups.delete")}
                className="rounded p-1 text-white/60 transition hover:bg-white/10 hover:text-red-400"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Shortcuts inside this group ──────────────────────── */}
      <div
        className="mx-auto flex flex-wrap justify-center"
        style={{
          gap: thumbnailSettings.gap,
          maxWidth: `min(90vw, ${rowMaxWidth}px)`,
        }}
      >
        {group.thumbnails.map((thumbnail) => (
          <ThumbnailItem
            key={thumbnail.id}
            thumbnail={thumbnail}
            size={thumbnailSettings.size}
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

        {!thumbnailSettings.hideAddButton && (
          <button
            type="button"
            onClick={openAdd}
            aria-label={t("thumbnails.add")}
            title={t("thumbnails.add")}
            className="group flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/60"
            style={{ width: thumbnailSettings.size + 24 }}
          >
            <span
              className="flex items-center justify-center rounded-2xl border-2 border-dashed border-white/50 bg-white/5 text-white/80 backdrop-blur-sm transition-all duration-300 group-hover:border-white/80 group-hover:bg-white/15 group-hover:text-white"
              style={{
                width: thumbnailSettings.size,
                height: thumbnailSettings.size,
              }}
            >
              <PlusIcon className="h-6 w-6" />
            </span>
            <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-white drop-shadow-md">
              {t("thumbnails.add")}
            </span>
          </button>
        )}

        {group.thumbnails.length === 0 && thumbnailSettings.hideAddButton ? (
          <p className="py-6 text-sm text-white/40">{t("groups.empty")}</p>
        ) : null}
      </div>

      {/* ── Delete confirmation dialog ───────────────────────── */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t("groups.confirmDelete", { name: group.name })}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {t("groups.confirmDeleteDesc")}
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              {t("groups.cancel")}
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setDeleteOpen(false);
                onBack();
                removeGroup(group.id);
              }}
            >
              {t("groups.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── Add / edit shortcut modal ────────────────────────── */}
      <CustomThumbnailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        editing={editingThumbnail}
        onAdd={(thumbnail) => addThumbnailToGroup(group.id, thumbnail)}
        onUpdate={(id, patch) => updateThumbnailInGroup(group.id, id, patch)}
        onRemove={(id) => removeThumbnailFromGroup(group.id, id)}
      />
    </div>
  );
}
