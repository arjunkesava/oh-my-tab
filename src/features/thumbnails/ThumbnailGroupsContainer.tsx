import { useEffect, useMemo, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { t } from "@/utilities/i18n";
import { GroupFolderTile } from "@/features/thumbnails/GroupFolderTile";
import { GroupDetailView } from "@/features/thumbnails/GroupDetailView";
import { ThumbnailItem } from "@/features/thumbnails/ThumbnailItem";
import { CustomThumbnailModal } from "@/features/thumbnails/CustomThumbnailModal";
import type { Thumbnail, ThumbnailGroup } from "@/utilities/types";
import { FolderPlusIcon, PlusIcon } from "@/components/icons";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type OverviewItem =
  | { type: "thumbnail"; data: Thumbnail }
  | { type: "group"; data: ThumbnailGroup };

export function ThumbnailGroupsContainer() {
  const thumbnails = useSettingsStore((s) => s.thumbnails);
  const addGroup = useSettingsStore((s) => s.addGroup);
  const removeGroup = useSettingsStore((s) => s.removeGroup);
  const reorderOverview = useSettingsStore((s) => s.reorderOverview);
  const moveThumbnailToGroup = useSettingsStore((s) => s.moveThumbnailToGroup);

  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [startRenaming, setStartRenaming] = useState(false);

  // Group pending deletion (drives the confirmation dialog).
  const [deleteTarget, setDeleteTarget] = useState<ThumbnailGroup | null>(null);

  // Ungrouped shortcut add/edit modal state.
  const [thumbModalOpen, setThumbModalOpen] = useState(false);
  const [editingThumbnail, setEditingThumbnail] = useState<Thumbnail | null>(null);

  // Drag-and-drop state for the overview.
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragType, setDragType] = useState<"thumbnail" | "group" | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [insertAfter, setInsertAfter] = useState(false);
  /** ID of the group tile that is highlighted as a "move into group" target. */
  const [dropIntoGroupId, setDropIntoGroupId] = useState<string | null>(null);

  const allowReposition = thumbnails.allowReposition;

  const activeGroup =
    thumbnails.groups.find((g) => g.id === activeGroupId) ?? null;

  // If the open group disappears (deleted/reset), fall back to the overview.
  useEffect(() => {
    if (activeGroupId && !activeGroup) {
      setActiveGroupId(null);
      setStartRenaming(false);
    }
  }, [activeGroupId, activeGroup]);

  /**
   * Build the combined overview item list, respecting overviewOrder when set.
   * Items not present in overviewOrder are appended at the end (e.g. newly
   * added after the first reorder).
   */
  const overviewItems = useMemo<OverviewItem[]>(() => {
    const { list, groups, overviewOrder } = thumbnails;
    if (overviewOrder && overviewOrder.length > 0) {
      const allMap = new Map<string, OverviewItem>();
      list.forEach((t) => allMap.set(t.id, { type: "thumbnail", data: t }));
      groups.forEach((g) => allMap.set(g.id, { type: "group", data: g }));
      const result: OverviewItem[] = [];
      for (const id of overviewOrder) {
        const item = allMap.get(id);
        if (item) result.push(item);
      }
      // Append anything not yet tracked in overviewOrder.
      allMap.forEach((item, id) => {
        if (!overviewOrder.includes(id)) result.push(item);
      });
      return result;
    }
    return [
      ...list.map((t): OverviewItem => ({ type: "thumbnail", data: t })),
      ...groups.map((g): OverviewItem => ({ type: "group", data: g })),
    ];
  }, [thumbnails]);

  const openGroup = (group: ThumbnailGroup, rename = false) => {
    setStartRenaming(rename);
    setActiveGroupId(group.id);
  };

  const goBack = () => {
    setActiveGroupId(null);
    setStartRenaming(false);
  };

  const handleAddGroup = () => {
    const id = `group-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    addGroup({ id, name: t("groups.defaultName"), thumbnails: [] });
    // Drill straight into the new group with the name field focused.
    setStartRenaming(true);
    setActiveGroupId(id);
  };

  const openAddThumbnail = () => {
    setEditingThumbnail(null);
    setThumbModalOpen(true);
  };

  const openEditThumbnail = (thumbnail: Thumbnail) => {
    setEditingThumbnail(thumbnail);
    setThumbModalOpen(true);
  };

  // ── Drag-and-drop handlers ─────────────────────────────────────

  const handleDragStart = (id: string, type: "thumbnail" | "group") => {
    setDragId(id);
    setDragType(type);
    setDragOverId(null);
    setDropIntoGroupId(null);
  };

  /**
   * When dragging a thumbnail over a group tile: highlight it as a drop-into
   * target instead of showing a reorder indicator. Groups dragged over groups
   * just reorder.
   */
  const handleDragOver = (id: string, after: boolean) => {
    if (id === dragId) return;
    const overItem = overviewItems.find((i) => i.data.id === id);
    if (dragType === "thumbnail" && overItem?.type === "group") {
      // Hovering a thumbnail over a group folder → "move into" mode.
      setDropIntoGroupId(id);
      setDragOverId(null);
    } else {
      setDropIntoGroupId(null);
      setDragOverId(id);
      setInsertAfter(after);
    }
  };

  const handleDrop = (id: string) => {
    if (!dragId) { clearDrag(); return; }

    // Drop into group: move thumbnail into the group.
    if (dropIntoGroupId && dropIntoGroupId === id && dragType === "thumbnail") {
      moveThumbnailToGroup(dragId, id);
      clearDrag();
      return;
    }

    if (dragId === id) { clearDrag(); return; }

    // Reorder within the overview list.
    const fromIndex = overviewItems.findIndex((i) => i.data.id === dragId);
    if (fromIndex === -1) { clearDrag(); return; }

    const newItems = [...overviewItems];
    const [moved] = newItems.splice(fromIndex, 1);
    const toIndex = newItems.findIndex((i) => i.data.id === id);
    if (toIndex === -1) { clearDrag(); return; }

    newItems.splice(insertAfter ? toIndex + 1 : toIndex, 0, moved);
    reorderOverview(newItems.map((i) => i.data.id));
    clearDrag();
  };

  const handleDragEnd = () => clearDrag();

  const clearDrag = () => {
    setDragId(null);
    setDragType(null);
    setDragOverId(null);
    setDropIntoGroupId(null);
  };

  // ──────────────────────────────────────────────────────────────

  const itemWidth = thumbnails.size + 24;
  const rowMaxWidth =
    thumbnails.columns * itemWidth + (thumbnails.columns - 1) * thumbnails.gap;

  return (
    <div className="groups-scroll w-full overflow-y-auto overscroll-contain pr-2 max-h-[52vh]">
      {activeGroup ? (
        /* ── Opened folder: shortcuts inside the group ────────── */
        <div
          key={`detail-${activeGroup.id}`}
          className="animate-in fade-in-0 zoom-in-95 duration-300 ease-out"
        >
          <GroupDetailView
            group={activeGroup}
            thumbnailSettings={thumbnails}
            onBack={goBack}
            startRenaming={startRenaming}
          />
        </div>
      ) : (
        /* ── Overview: ungrouped shortcuts + group folders ────── */
        <div
          key="overview"
          className="animate-in fade-in-0 zoom-in-105 duration-300 ease-out"
        >
          <div
            className="mx-auto flex flex-wrap justify-center"
            style={{
              gap: thumbnails.gap,
              maxWidth: `min(90vw, ${rowMaxWidth}px)`,
            }}
          >
            {/* Combined overview: ungrouped thumbnails + group folders in overviewOrder. */}
            {overviewItems.map((item) => {
              if (item.type === "thumbnail") {
                return (
                  <ThumbnailItem
                    key={item.data.id}
                    thumbnail={item.data}
                    size={thumbnails.size}
                    onEdit={openEditThumbnail}
                    draggable={allowReposition}
                    isDragging={dragId === item.data.id}
                    isDropTarget={dragOverId === item.data.id}
                    insertAfter={insertAfter}
                    onDragStart={(id) => handleDragStart(id, "thumbnail")}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onDragEnd={handleDragEnd}
                  />
                );
              }
              return (
                <GroupFolderTile
                  key={item.data.id}
                  group={item.data}
                  size={thumbnails.size}
                  onOpen={openGroup}
                  onEdit={(g) => openGroup(g, true)}
                  onDelete={(g) => setDeleteTarget(g)}
                  draggable={allowReposition}
                  isDragging={dragId === item.data.id}
                  isDropTarget={dragOverId === item.data.id}
                  insertAfter={insertAfter}
                  isDropIntoTarget={dropIntoGroupId === item.data.id}
                  onDragStart={(id) => handleDragStart(id, "group")}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}
                />
              );
            })}

            {/* Add-shortcut tile (ungrouped) */}
            {!thumbnails.hideAddButton && (
              <button
                type="button"
                onClick={openAddThumbnail}
                aria-label={t("thumbnails.add")}
                title={t("thumbnails.add")}
                className="group flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/60"
                style={{ width: thumbnails.size + 24 }}
              >
                <span
                  className="flex items-center justify-center rounded-2xl border-2 border-dashed border-white/50 bg-white/5 text-white/80 backdrop-blur-sm transition-all duration-300 group-hover:border-white/80 group-hover:bg-white/15 group-hover:text-white"
                  style={{ width: thumbnails.size, height: thumbnails.size }}
                >
                  <PlusIcon className="h-6 w-6" />
                </span>
                <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-white drop-shadow-md">
                  {t("thumbnails.add")}
                </span>
              </button>
            )}

            {/* New-group tile — styled as a dashed folder to match the grid */}
            {!thumbnails.hideNewGroupButton && (
              <button
                type="button"
                onClick={handleAddGroup}
                aria-label={t("groups.new")}
                title={t("groups.new")}
                className="group flex flex-col items-center gap-2 rounded-2xl p-2 outline-none transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/60"
                style={{ width: thumbnails.size + 24 }}
              >
                <span
                  className="flex items-center justify-center rounded-[26%] border-2 border-dashed border-white/50 bg-white/5 text-white/80 backdrop-blur-sm transition-all duration-300 group-hover:border-white/80 group-hover:bg-white/15 group-hover:text-white"
                  style={{ width: thumbnails.size, height: thumbnails.size }}
                >
                  <FolderPlusIcon className="h-7 w-7" />
                </span>
                <span className="line-clamp-1 max-w-full text-center text-xs font-medium text-white drop-shadow-md">
                  {t("groups.new")}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Ungrouped shortcut add / edit modal ──────────────── */}
      <CustomThumbnailModal
        open={thumbModalOpen}
        onOpenChange={setThumbModalOpen}
        editing={editingThumbnail}
      />

      {/* ── Group delete confirmation (from folder hover) ────── */}
      <Dialog
        open={deleteTarget !== null}
        onOpenChange={(next) => {
          if (!next) setDeleteTarget(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t("groups.confirmDelete", { name: deleteTarget?.name ?? "" })}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {t("groups.confirmDeleteDesc")}
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              {t("groups.cancel")}
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (deleteTarget) removeGroup(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              {t("groups.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
