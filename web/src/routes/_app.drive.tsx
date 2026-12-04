import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  DownloadIcon,
  EyeIcon,
  FileArchiveIcon,
  FolderInputIcon,
  FolderPlusIcon,
  Link2Icon,
  Loader2Icon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  StickyNoteIcon,
  Trash2Icon,
  UploadCloudIcon,
  UploadIcon,
  XCircleIcon,
  XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress, ProgressPercent } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState as EmptyHero } from "@/components/empty-state";
import { FileGlyph } from "@/components/file-glyph";
import {
  ConfirmDialog,
  MoveDialog,
  NameDialog,
  NoteDialog,
  PreviewDialog,
  ShareDialog,
  type ShareTarget,
  canPreview,
  downloadItem,
} from "@/components/drive-dialogs";
import { api, getConfig } from "@/lib/api";
import { downloadFolderZip } from "@/lib/bundle";
import { itemKeys, sealMeta, sealName, toB64 } from "@/lib/crypto";
import { useDrive, type DFolder, type DItem } from "@/lib/drive";
import { formatBytes } from "@/lib/format";
import { DateLabel } from "@/components/date-label";
import { t as tr, useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";
import { storeItem } from "@/lib/transfer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/drive")({
  validateSearch: (s: Record<string, unknown>): { folder?: string } =>
    typeof s.folder === "string" ? { folder: s.folder } : {},
  component: DrivePage,
});

type Upload = {
  key: string;
  name: string;
  progress: number;
  state: "queued" | "uploading" | "done" | "error";
  error?: string;
};

type Dialog =
  | { t: "newFolder" }
  | { t: "note" }
  | { t: "editNote"; i: DItem }
  | { t: "renameFolder"; f: DFolder }
  | { t: "renameItem"; i: DItem }
  | { t: "moveFolder"; f: DFolder }
  | { t: "moveItem"; i: DItem }
  | { t: "deleteFolder"; f: DFolder }
  | { t: "deleteItem"; i: DItem }
  | null;

function DrivePage() {
  const { folder: folderId = null } = Route.useSearch();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { masterKey } = useSession();
  const { t, tn } = useI18n();
  const { data, isLoading, error } = useDrive();
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState<Dialog>(null);
  const [preview, setPreview] = useState<DItem | null>(null);
  const [sharing, setSharing] = useState<ShareTarget | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const uploadChain = useRef(Promise.resolve());

  const refresh = () => qc.invalidateQueries({ queryKey: ["drive"] });

  // Tidy the upload tray away shortly after everything has finished.
  const settled = uploads.length > 0 && uploads.every((u) => u.state === "done");
  useEffect(() => {
    if (!settled) return;
    const timer = setTimeout(() => setUploads([]), 4000);
    return () => clearTimeout(timer);
  }, [settled]);
  const closeDialog = useCallback(() => setDialog(null), []);

  const folderMap = useMemo(() => new Map(data?.folders.map((f) => [f.id, f]) ?? []), [data]);
  const current = folderId ? folderMap.get(folderId) : undefined;
  const crumbs = useMemo(() => {
    const out: DFolder[] = [];
    let f = current;
    while (f) {
      out.unshift(f);
      f = f.parentId ? folderMap.get(f.parentId) : undefined;
    }
    return out;
  }, [current, folderMap]);

  const q = query.trim().toLowerCase();
  const usage = data?.usage;
  const folders = useMemo(
    () =>
      (data?.folders ?? [])
        .filter((f) => (q ? f.name.toLowerCase().includes(q) : f.parentId === folderId))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [data, folderId, q],
  );
  const items = useMemo(
    () =>
      (data?.items ?? []).filter((i) =>
        q ? i.name.toLowerCase().includes(q) : i.folderId === folderId,
      ),
    [data, folderId, q],
  );
  const folderSizes = useMemo(() => {
    const direct = new Map<string, number>();
    for (const i of data?.items ?? [])
      if (i.folderId) direct.set(i.folderId, (direct.get(i.folderId) ?? 0) + i.size);
    const kids = new Map<string, string[]>();
    for (const f of data?.folders ?? [])
      if (f.parentId) kids.set(f.parentId, [...(kids.get(f.parentId) ?? []), f.id]);
    const total = new Map<string, number>();
    const sum = (id: string, seen = new Set<string>()): number => {
      if (total.has(id)) return total.get(id)!;
      if (seen.has(id)) return 0;
      seen.add(id);
      const size =
        (direct.get(id) ?? 0) + (kids.get(id) ?? []).reduce((n, k) => n + sum(k, seen), 0);
      total.set(id, size);
      return size;
    };
    for (const f of data?.folders ?? []) sum(f.id);
    return total;
  }, [data]);
  const counts = useMemo(() => {
    const m = new Map<string | null, number>();
    for (const f of data?.folders ?? []) m.set(f.parentId, (m.get(f.parentId) ?? 0) + 1);
    for (const i of data?.items ?? []) m.set(i.folderId, (m.get(i.folderId) ?? 0) + 1);
    return m;
  }, [data]);

  // ------------------------------------------------------------ uploads

  const enqueue = async (files: File[]) => {
    if (!masterKey || files.length === 0) return;
    const config = await getConfig();
    const batch: Upload[] = files.map((f, i) => ({
      key: `${Date.now()}-${i}-${f.name}`,
      name: f.name,
      progress: 0,
      state: "queued",
    }));
    setUploads((u) => [...u.filter((x) => x.state !== "done"), ...batch]);
    const patch = (key: string, p: Partial<Upload>) =>
      setUploads((u) => u.map((x) => (x.key === key ? { ...x, ...p } : x)));

    files.forEach((file, i) => {
      const key = batch[i].key;
      uploadChain.current = uploadChain.current.then(async () => {
        if (file.size > config.maxFileSize) {
          patch(key, {
            state: "error",
            error: t("Larger than {size}", { size: formatBytes(config.maxFileSize) }),
          });
          return;
        }
        patch(key, { state: "uploading" });
        try {
          await storeItem({
            kind: "file",
            name: file.name,
            type: file.type,
            blob: file,
            masterKey,
            folderId,
            onProgress: (p) => patch(key, { progress: p }),
          });
          patch(key, { state: "done", progress: 1 });
          refresh();
        } catch (e) {
          patch(key, { state: "error", error: (e as Error).message });
        }
      });
    });
  };

  // ------------------------------------------------------------ mutations

  const createFolder = async (name: string) => {
    await api("/api/folders", {
      body: { parentId: folderId ?? undefined, encName: toB64(await sealName(masterKey!, name)) },
    });
    await refresh();
  };
  const renameFolder = (f: DFolder) => async (name: string) => {
    await api(`/api/folders/${f.id}`, {
      method: "PATCH",
      body: { encName: toB64(await sealName(masterKey!, name)) },
    });
    await refresh();
  };
  const renameItem = (i: DItem) => async (name: string) => {
    const keys = await itemKeys(i.fileKey!);
    const encMeta = toB64(await sealMeta(keys, { name, type: i.type, size: i.size, v: 1 }, i.id));
    await api(`/api/items/${i.id}`, { method: "PATCH", body: { encMeta } });
    await refresh();
  };
  const moveFolder = (f: DFolder) => async (target: string | null) => {
    await api(`/api/folders/${f.id}`, { method: "PATCH", body: { parentId: target ?? "" } });
    await refresh();
    toast.success(t("Moved “{name}”", { name: f.name }));
  };
  const moveItem = (i: DItem) => async (target: string | null) => {
    await api(`/api/items/${i.id}`, { method: "PATCH", body: { folderId: target ?? "" } });
    await refresh();
    toast.success(t("Moved “{name}”", { name: i.name }));
  };
  const del = async (path: string, label: string) => {
    try {
      await api(path, { method: "DELETE" });
      await refresh();
      toast.success(t("Deleted “{name}”", { name: label }));
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const zipping = useRef(new Set<string>());
  const zipFolder = async (f: DFolder) => {
    if (!data || zipping.current.has(f.id)) return;
    zipping.current.add(f.id);
    const label = tr("Decrypting {name}…", { name: f.name });
    const id = toast.loading(label);
    try {
      const failed = await downloadFolderZip(data, f, (p) =>
        toast.loading(`${label} ${Math.round(p * 100)}%`, { id }),
      );
      if (failed.length)
        toast.warning(
          tn(
            failed.length,
            "{n} file was no longer available",
            "{n} files were no longer available",
          ),
          { id },
        );
      else toast.success(tr("Download ready"), { id });
    } catch (e) {
      toast.error((e as Error).message, { id });
    } finally {
      zipping.current.delete(f.id);
    }
  };

  const folderMenu = (f: DFolder) => (
    <>
      <DropdownMenuItem onClick={() => setSharing({ type: "folder", folder: f })}>
        {/* Phones: the short words, the menu is narrow there. */}
        <Link2Icon /> <span className="sm:hidden">{t("Share")}</span>
        <span className="max-sm:hidden">{t("Share folder")}</span>
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => zipFolder(f)}>
        <FileArchiveIcon /> <span className="sm:hidden">{t("Download .zip")}</span>
        <span className="max-sm:hidden">{t("Download as .zip")}</span>
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => setDialog({ t: "renameFolder", f })}>
        <PencilIcon /> {t("Rename")}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => setDialog({ t: "moveFolder", f })}>
        <FolderInputIcon /> {t("Move")}
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive" onClick={() => setDialog({ t: "deleteFolder", f })}>
        <Trash2Icon /> {t("Delete")}
      </DropdownMenuItem>
    </>
  );

  const openItem = (i: DItem) => {
    if (i.broken) return toast.error(t("This item can't be decrypted with your key"));
    setPreview(i);
  };

  // ------------------------------------------------------------ render

  const empty = !isLoading && folders.length === 0 && items.length === 0;

  return (
    <div
      className="relative mx-auto flex min-h-full max-w-6xl flex-col px-4 py-6 max-md:pb-20 sm:px-8 sm:py-8"
      onDragEnter={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        dragDepth.current++;
        setDragging(true);
      }}
      onDragLeave={() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (dragDepth.current === 0) setDragging(false);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        dragDepth.current = 0;
        setDragging(false);
        enqueue(Array.from(e.dataTransfer.files));
      }}
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {crumbs.length > 0 || q ? (
            <nav className="flex min-w-0 items-center gap-1 text-sm text-muted-foreground">
              <Link to="/drive" search={{}} className="shrink-0 hover:text-foreground">
                {t("My drive")}
              </Link>
              {!q &&
                crumbs.slice(0, -1).map((c) => (
                  <span key={c.id} className="flex min-w-0 items-center gap-1">
                    <ChevronRightIcon className="size-3.5 shrink-0" />
                    <Link
                      to="/drive"
                      search={{ folder: c.id }}
                      className="truncate hover:text-foreground"
                    >
                      {c.name}
                    </Link>
                  </span>
                ))}
            </nav>
          ) : (
            usage && (
              <div className="flex items-center gap-3">
                <p className="eyebrow tabular-nums">
                  {t("{used} of {total}", {
                    used: formatBytes(usage.used),
                    total: formatBytes(usage.quota),
                  })}
                </p>
                <Progress
                  value={usage.quota ? Math.min(100, (usage.used / usage.quota) * 100) : 0}
                  className="h-1.5 w-28"
                />
              </div>
            )
          )}
          <div className="mt-1.5 flex min-w-0 items-center gap-3">
            {current && !q && (
              <Button variant="outline" size="icon" className="shrink-0 rounded-full" asChild>
                <Link
                  to="/drive"
                  search={current.parentId ? { folder: current.parentId } : {}}
                  aria-label={t("Back")}
                  title={t("Back")}
                >
                  <ArrowLeftIcon />
                </Link>
              </Button>
            )}
            <h1 className="truncate text-4xl leading-tight font-semibold tracking-tight">
              {q ? t("Search") : (current?.name ?? t("My drive"))}
            </h1>
            {current && !q && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0 rounded-full"
                    aria-label={t("More actions")}
                  >
                    <MoreHorizontalIcon />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-48">
                  {folderMenu(current)}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-72 sm:flex-none">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Search your drive")}
              className="h-10 rounded-full border-transparent bg-muted pl-10 dark:bg-muted"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={t("Clear search")}
              >
                <XIcon className="size-4" />
              </button>
            )}
          </div>
          <NewMenu
            onUpload={() => fileInput.current?.click()}
            onFolder={() => setDialog({ t: "newFolder" })}
            onNote={() => setDialog({ t: "note" })}
            className="hidden md:inline-flex"
          />
        </div>
      </div>

      <input
        ref={fileInput}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          enqueue(Array.from(e.target.files ?? []));
          e.target.value = "";
        }}
      />

      {/* Listing */}
      <div className="mt-6 flex-1">
        {error ? (
          <p className="rounded-2xl border p-6 text-sm text-destructive">
            {(error as Error).message}
          </p>
        ) : isLoading ? (
          <div className="grid gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-14 rounded-xl" />
            ))}
          </div>
        ) : empty ? (
          <EmptyState
            searching={!!q}
            onUpload={() => fileInput.current?.click()}
            onNote={() => setDialog({ t: "note" })}
          />
        ) : (
          <div className="grid gap-10">
            {folders.length > 0 && (
              <section>
                <h2 className="mb-2 px-3 font-sans text-sm font-medium text-muted-foreground">
                  {t("Folders")}
                </h2>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {folders.map((f) => {
                    const links = data?.sharesByFolder.get(f.id)?.length ?? 0;
                    const n = counts.get(f.id) ?? 0;
                    return (
                      <FolderCard
                        key={f.id}
                        name={f.name}
                        sub={[
                          tn(n, "{n} item", "{n} items"),
                          formatBytes(folderSizes.get(f.id) ?? 0),
                        ]}
                        links={links}
                        onOpen={() => {
                          setQuery("");
                          navigate({ to: "/drive", search: { folder: f.id } });
                        }}
                        onShare={() => setSharing({ type: "folder", folder: f })}
                        menu={folderMenu(f)}
                      />
                    );
                  })}
                </ul>
              </section>
            )}
            {items.length > 0 && (
              <section>
                <div className="rounded-2xl bg-muted p-1.5">
                  <div className="hidden grid-cols-[minmax(0,1fr)_7rem_8rem_4.5rem] gap-4 px-6 pt-2.5 pb-2 text-xs text-muted-foreground md:grid">
                    <span>{t("Name")}</span>
                    <span>{t("Size")}</span>
                    <span>{t("Added")}</span>
                    <span />
                  </div>
                  <ul className="grid gap-0.5">
                    {items.map((i) => {
                      const links = data?.sharesByItem.get(i.id)?.length ?? 0;
                      return (
                        <Row
                          key={i.id}
                          glyph={
                            <FileGlyph
                              kind={i.kind}
                              type={i.type}
                              name={i.name}
                              className="size-8"
                            />
                          }
                          name={i.name}
                          muted={i.broken}
                          sub={
                            i.broken
                              ? t("Can't be decrypted")
                              : i.kind === "text"
                                ? t("Note")
                                : i.requestId
                                  ? [
                                      describeType(i.type, i.name),
                                      i.from
                                        ? t("from {name}", { name: i.from })
                                        : t("via file request"),
                                    ]
                                  : describeType(i.type, i.name)
                          }
                          title={i.note}
                          size={formatBytes(i.size)}
                          added={i.createdAt}
                          links={links}
                          onOpen={() => openItem(i)}
                          onShare={
                            i.broken ? undefined : () => setSharing({ type: "item", item: i })
                          }
                          menu={
                            <>
                              {canPreview(i) && (
                                <DropdownMenuItem onClick={() => setPreview(i)}>
                                  <EyeIcon /> {t("Preview")}
                                </DropdownMenuItem>
                              )}
                              {!i.broken && i.kind === "text" && (
                                <DropdownMenuItem onClick={() => setDialog({ t: "editNote", i })}>
                                  <PencilIcon /> {t("Edit")}
                                </DropdownMenuItem>
                              )}
                              {!i.broken && (
                                <>
                                  <DropdownMenuItem onClick={() => downloadItem(i)}>
                                    <DownloadIcon /> {t("Download")}
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => setSharing({ type: "item", item: i })}
                                  >
                                    <Link2Icon /> {t("Share link")}
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => setDialog({ t: "renameItem", i })}
                                  >
                                    <PencilIcon /> {t("Rename")}
                                  </DropdownMenuItem>
                                </>
                              )}
                              <DropdownMenuItem onClick={() => setDialog({ t: "moveItem", i })}>
                                <FolderInputIcon /> {t("Move")}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() => setDialog({ t: "deleteItem", i })}
                              >
                                <Trash2Icon /> {t("Delete")}
                              </DropdownMenuItem>
                            </>
                          }
                        />
                      );
                    })}
                  </ul>
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Mobile floating action */}
      <div className="fixed right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-20 md:hidden">
        <NewMenu
          onUpload={() => fileInput.current?.click()}
          onFolder={() => setDialog({ t: "newFolder" })}
          onNote={() => setDialog({ t: "note" })}
          fab
        />
      </div>

      {/* Drop overlay */}
      {dragging && (
        <div className="pointer-events-none fixed inset-0 z-40 grid place-items-center bg-background/70 backdrop-blur-sm">
          <div className="grid place-items-center gap-3 rounded-3xl border-2 border-dashed border-primary bg-card px-12 py-10 text-center shadow-soft">
            <UploadCloudIcon className="size-8 text-primary" />
            <p className="font-medium">{t("Drop to encrypt & upload")}</p>
            <p className="text-sm text-muted-foreground">
              {t("into {name}", { name: current?.name ?? t("My drive") })}
            </p>
          </div>
        </div>
      )}

      <UploadTray
        uploads={uploads}
        onClear={() =>
          setUploads((u) => u.filter((x) => x.state === "uploading" || x.state === "queued"))
        }
      />

      {/* Dialogs */}
      <NameDialog
        open={dialog?.t === "newFolder"}
        onOpenChange={closeDialog}
        title={t("New folder")}
        cta={t("Create")}
        onSubmit={createFolder}
      />
      <NoteDialog open={dialog?.t === "note"} onOpenChange={closeDialog} folderId={folderId} />
      {dialog?.t === "editNote" && (
        <NoteDialog
          open
          onOpenChange={closeDialog}
          folderId={dialog.i.folderId}
          item={dialog.i}
          shares={data?.sharesByItem.get(dialog.i.id) ?? []}
        />
      )}
      {dialog?.t === "renameFolder" && (
        <NameDialog
          open
          onOpenChange={closeDialog}
          title={t("Rename folder")}
          initial={dialog.f.name}
          cta={t("Rename")}
          onSubmit={renameFolder(dialog.f)}
        />
      )}
      {dialog?.t === "renameItem" && (
        <NameDialog
          open
          onOpenChange={closeDialog}
          title={t("Rename")}
          initial={dialog.i.name}
          cta={t("Rename")}
          onSubmit={renameItem(dialog.i)}
        />
      )}
      {dialog?.t === "moveFolder" && (
        <MoveDialog
          open
          onOpenChange={closeDialog}
          folders={data?.folders ?? []}
          exclude={dialog.f.id}
          from={dialog.f.parentId}
          onMove={moveFolder(dialog.f)}
        />
      )}
      {dialog?.t === "moveItem" && (
        <MoveDialog
          open
          onOpenChange={closeDialog}
          folders={data?.folders ?? []}
          from={dialog.i.folderId}
          onMove={moveItem(dialog.i)}
        />
      )}
      <ConfirmDialog
        open={dialog?.t === "deleteFolder"}
        onOpenChange={closeDialog}
        title={t("Delete “{name}”?", { name: dialog?.t === "deleteFolder" ? dialog.f.name : "" })}
        description={t(
          "The folder, everything inside it and all their share links will be permanently destroyed.",
        )}
        cta={t("Delete folder")}
        onConfirm={() => {
          if (dialog?.t !== "deleteFolder") return;
          const f = dialog.f;
          // Deleting the open folder (from its own menu) leaves nothing to show: step out to its parent.
          if (crumbs.some((c) => c.id === f.id))
            navigate({ to: "/drive", search: f.parentId ? { folder: f.parentId } : {} });
          return del(`/api/folders/${f.id}`, f.name);
        }}
      />
      <ConfirmDialog
        open={dialog?.t === "deleteItem"}
        onOpenChange={closeDialog}
        title={t("Delete “{name}”?", { name: dialog?.t === "deleteItem" ? dialog.i.name : "" })}
        description={t(
          "The encrypted file and all of its share links will be permanently destroyed.",
        )}
        cta={t("Delete")}
        onConfirm={() => {
          if (dialog?.t === "deleteItem") return del(`/api/items/${dialog.i.id}`, dialog.i.name);
        }}
      />
      <PreviewDialog
        item={preview}
        onOpenChange={(o) => !o && setPreview(null)}
        onEdit={(i) => {
          setPreview(null);
          setDialog({ t: "editNote", i });
        }}
      />
      <ShareDialog target={sharing} drive={data} onOpenChange={(o) => !o && setSharing(null)} />
    </div>
  );
}

function NewMenu({
  onUpload,
  onFolder,
  onNote,
  fab,
  className,
}: {
  onUpload: () => void;
  onFolder: () => void;
  onNote: () => void;
  fab?: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {fab ? (
          <Button size="icon-lg" className="size-14 shadow-lg" aria-label={t("New")}>
            <PlusIcon className="size-6" />
          </Button>
        ) : (
          <Button className={className}>
            <PlusIcon /> {t("New")}
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side={fab ? "top" : "bottom"} className="min-w-48">
        <DropdownMenuItem onClick={onUpload}>
          <UploadIcon /> {t("Upload files")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onNote}>
          <StickyNoteIcon /> {t("New note")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onFolder}>
          <FolderPlusIcon /> {t("New folder")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Row({
  glyph,
  name,
  sub,
  size,
  added,
  links,
  muted,
  title,
  onOpen,
  onShare,
  menu,
}: {
  glyph: React.ReactNode;
  name: string;
  sub: string | string[];
  size: string;
  added: number;
  links: number;
  muted?: boolean;
  /** Shown on hover: for a requested file, the message its sender left. */
  title?: string;
  onOpen: () => void;
  onShare?: () => void;
  menu: React.ReactNode;
}) {
  const { t } = useI18n();
  return (
    <li className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl px-3 transition-colors hover:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)] md:grid-cols-[minmax(0,1fr)_7rem_8rem_4.5rem] md:gap-4 md:px-4">
      <button
        onClick={onOpen}
        title={title}
        className="flex h-14 min-w-0 items-center gap-3.5 rounded-xl px-2 text-left"
      >
        {glyph}
        <span className="min-w-0">
          <span
            className={cn(
              "block truncate text-sm font-medium",
              muted && "text-muted-foreground italic",
            )}
          >
            {name}
          </span>
          <span className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Parts parts={sub} className="min-w-0 truncate" />
            <span className="shrink-0 md:hidden">{size}</span>
            {links > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-1.5 py-px text-[0.6875rem] text-secondary-foreground">
                <Link2Icon className="size-3" /> {links}
              </span>
            )}
          </span>
        </span>
      </button>
      <span className="hidden text-sm text-muted-foreground tabular-nums md:block">{size}</span>
      <DateLabel
        at={added}
        className="hidden w-fit cursor-default justify-self-start text-sm text-muted-foreground tabular-nums md:block"
      />
      <div className="flex items-center justify-end">
        {onShare && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onShare}
            className="hidden opacity-0 group-hover:opacity-100 focus-visible:opacity-100 md:inline-flex"
            aria-label={t("Share")}
          >
            <Link2Icon />
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label={t("More actions")}>
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-44">
            {menu}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </li>
  );
}

/** Bits of an item's subtitle, spaced apart rather than strung on dots. */
function Parts({ parts, className }: { parts: string | string[]; className?: string }) {
  const list = typeof parts === "string" ? [parts] : parts;
  return (
    <span className={cn("flex gap-2.5", className)}>
      {list.map((p, i) => (
        <span key={i} className={i === list.length - 1 ? "truncate" : "shrink-0"}>
          {p}
        </span>
      ))}
    </span>
  );
}

function FolderCard({
  name,
  sub,
  links,
  onOpen,
  onShare,
  menu,
}: {
  name: string;
  sub: string | string[];
  links: number;
  onOpen: () => void;
  onShare: () => void;
  menu: React.ReactNode;
}) {
  const { t } = useI18n();
  return (
    <li className="group relative flex h-16 items-center gap-1 rounded-2xl bg-muted pr-1.5 pl-3 transition-colors hover:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]">
      <button
        onClick={onOpen}
        className="flex h-full min-w-0 flex-1 items-center gap-3 rounded-2xl text-left"
      >
        <FileGlyph kind="folder" className="size-9" />
        <span className="min-w-0">
          <span className="block truncate font-medium">{name}</span>
          <span className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Parts parts={sub} className="min-w-0 truncate" />
            {links > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-1.5 py-px text-[0.6875rem] text-secondary-foreground">
                <Link2Icon className="size-3" /> {links}
              </span>
            )}
          </span>
        </span>
      </button>
      <div className="flex shrink-0 items-center">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onShare}
          className="hidden opacity-0 group-hover:opacity-100 focus-visible:opacity-100 md:inline-flex"
          aria-label={t("Share")}
        >
          <Link2Icon />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label={t("More actions")}>
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-44">
            {menu}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </li>
  );
}

function describeType(type: string, name: string) {
  const ext = name.includes(".") ? name.split(".").pop()!.toUpperCase() : "";
  if (ext && ext.length <= 5) return tr("{ext} file", { ext });
  if (type.startsWith("image/")) return tr("Image");
  if (type.startsWith("video/")) return tr("Video");
  if (type.startsWith("audio/")) return tr("Audio");
  return tr("File");
}

function EmptyState({
  searching,
  onUpload,
  onNote,
}: {
  searching: boolean;
  onUpload: () => void;
  onNote: () => void;
}) {
  const { t } = useI18n();
  if (searching) {
    return (
      <div className="grid place-items-center rounded-3xl border border-dashed py-20 text-center">
        <SearchIcon className="size-6 text-muted-foreground" />
        <p className="mt-3 font-medium">{t("No matches")}</p>
        <p className="text-sm text-muted-foreground">
          {t("Names are decrypted locally, so search stays private too.")}
        </p>
      </div>
    );
  }
  return (
    <EmptyHero
      image="folder"
      title={t("Nothing here yet")}
      dashed
      actions={
        <>
          <Button size="lg" onClick={onUpload}>
            <UploadIcon /> {t("Upload files")}
          </Button>
          <Button size="lg" variant="outline" onClick={onNote}>
            <StickyNoteIcon /> {t("Write a note")}
          </Button>
        </>
      }
    >
      {t(
        "Drag files anywhere on this page, or start with a note. Everything is encrypted before it leaves your device.",
      )}
    </EmptyHero>
  );
}

function UploadTray({ uploads, onClear }: { uploads: Upload[]; onClear: () => void }) {
  const { t, tn } = useI18n();
  if (uploads.length === 0) return null;
  const active = uploads.filter((u) => u.state === "uploading" || u.state === "queued").length;
  return (
    <div className="fixed right-4 bottom-[calc(10rem+env(safe-area-inset-bottom))] left-4 z-30 overflow-hidden rounded-2xl border bg-popover shadow-soft sm:left-auto sm:w-80 md:bottom-6">
      <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
        <p className="text-sm font-medium">
          {active
            ? tn(active, "Encrypting {n} file…", "Encrypting {n} files…")
            : t("Uploads complete")}
        </p>
        {!active && (
          <Button variant="ghost" size="icon-xs" onClick={onClear} aria-label={t("Dismiss")}>
            <XIcon />
          </Button>
        )}
      </div>
      <ul className="grid max-h-60 [scrollbar-width:thin] gap-1.5 overflow-x-hidden overflow-y-auto px-3 pb-3">
        {uploads.map((u) => (
          <li key={u.key} className="grid min-w-0 gap-1.5 rounded-xl bg-muted/50 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2 text-sm">
              {u.state === "done" ? (
                <CheckCircle2Icon className="size-4 shrink-0 text-primary" />
              ) : u.state === "error" ? (
                <XCircleIcon className="size-4 shrink-0 text-destructive" />
              ) : (
                <Loader2Icon
                  className={cn(
                    "size-4 shrink-0 text-muted-foreground",
                    u.state === "uploading" && "animate-spin",
                  )}
                />
              )}
              <span className="min-w-0 flex-1 truncate">{u.name}</span>
              {u.state === "uploading" && (
                <ProgressPercent
                  value={u.progress}
                  className="shrink-0 font-mono text-xs text-muted-foreground"
                />
              )}
            </div>
            {u.state === "uploading" && <Progress value={u.progress * 100} className="h-1" />}
            {u.error && <p className="text-xs break-words text-destructive">{u.error}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
