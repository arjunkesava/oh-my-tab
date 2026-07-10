import { useEffect, useState } from "react";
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

export function ThumbnailGroupsContainer() {
  const thumbnails = useSettingsStore((s) => s.thumbnails);
  const addGroup = useSettingsStore((s) => s.addGroup);
  const removeGroup = useSettingsStore((s) => s.removeGroup);

  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [startRenaming, setStartRenaming] = useState(false);

  // Group pending deletion (drives the confirmation dialog).
  const [deleteTarget, setDeleteTarget] = useState<ThumbnailGroup | null>(null);

  // Ungrouped shortcut add/edit modal state.
  const [thumbModalOpen, setThumbModalOpen] = useState(false);
  const [editingThumbnail, setEditingThumbnail] = useState<Thumbnail | null>(null);

  const activeGroup =
    thumbnails.groups.find((g) => g.id === activeGroupId) ?? null;

  // If the open group disappears (deleted/reset), fall back to the overview.
  useEffect(() => {
    if (activeGroupId && !activeGroup) {
      setActiveGroupId(null);
      setStartRenaming(false);
    }
  }, [activeGroupId, activeGroup]);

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
            {/* Ungrouped, top-level shortcuts */}
            {thumbnails.list.map((thumbnail) => (
              <ThumbnailItem
                key={thumbnail.id}
                thumbnail={thumbnail}
                size={thumbnails.size}
                onEdit={openEditThumbnail}
              />
            ))}

            {/* Group folders */}
            {thumbnails.groups.map((group) => (
              <GroupFolderTile
                key={group.id}
                group={group}
                size={thumbnails.size}
                onOpen={openGroup}
                onEdit={(g) => openGroup(g, true)}
                onDelete={(g) => setDeleteTarget(g)}
              />
            ))}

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
