import { useEffect, useMemo, useRef, useState } from "react";
import { ProgressPercent } from "@/components/ui/progress";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  EyeIcon,
  DownloadIcon,
  FlameIcon,
  KeyRoundIcon,
  Loader2Icon,
  PencilIcon,
  PlusIcon,
  TimerIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { OptionPicker } from "@/components/option-picker";
import { ResponsiveDialog } from "@/components/responsive-dialog";
import {
  ShareOptionsFields,
  defaultShareOptions,
  toShareOptions,
} from "@/components/share-options";
import { ShareResult } from "@/components/share-result";
import { FileGlyph } from "@/components/file-glyph";
import { api } from "@/lib/api";
import type { DFolder, DItem, DShare, Drive } from "@/lib/drive";
import { collectFolder, shareFolder } from "@/lib/bundle";
import { formatBytes, relativeTime, noteStamp } from "@/lib/format";
import { t as tr, useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";
import { track } from "@/lib/analytics";
import { canCarryOver, replaceNote } from "@/lib/notes";
import {
  createShare,
  downloadToBlob,
  saveDecrypted,
  storeItem,
  type CreatedShare,
} from "@/lib/transfer";
import { useCopy } from "@/hooks/use-copy";
import { cn } from "@/lib/utils";

// ------------------------------------------------------------------ helpers

export function itemBlobOpts(item: DItem) {
  return {
    url: `/api/items/${item.id}/blob`,
    fileKey: item.fileKey!,
    chunkSize: item.row.chunkSize,
    chunkCount: item.row.chunkCount,
    size: item.row.size,
    name: item.name,
    type: item.type,
  };
}

export async function downloadItem(item: DItem) {
  const id = toast.loading(tr("Decrypting {name}…", { name: item.name }));
  try {
    await saveDecrypted({
      ...itemBlobOpts(item),
      onProgress: (p) =>
        toast.loading(`${tr("Decrypting {name}…", { name: item.name })} ${Math.round(p * 100)}%`, {
          id,
        }),
    });
    toast.success(tr("Download ready"), { id });
  } catch (e) {
    toast.error((e as Error).message, { id });
  }
}

// --------------------------------------------------------------- name dialog

export function NameDialog({
  open,
  onOpenChange,
  title,
  initial = "",
  cta,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  initial?: string;
  cta: string;
  onSubmit: (name: string) => Promise<void>;
}) {
  const [name, setName] = useState(initial);
  const [busy, setBusy] = useState(false);
  const { t } = useI18n();
  useEffect(() => {
    if (open) setName(initial);
  }, [open, initial]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      await onSubmit(name.trim());
      onOpenChange(false);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title={title}>
      <form onSubmit={submit} className="grid gap-4">
        <Input value={name} onChange={(e) => setName(e.target.value)} autoFocus maxLength={255} />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Cancel")}
          </Button>
          <Button type="submit" disabled={busy || !name.trim()}>
            {busy && <Loader2Icon className="animate-spin" />} {cta}
          </Button>
        </div>
      </form>
    </ResponsiveDialog>
  );
}

// --------------------------------------------------------------- move dialog

export function MoveDialog({
  open,
  onOpenChange,
  folders,
  exclude,
  from,
  onMove,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  folders: DFolder[];
  /** A folder being moved: it and its descendants are not valid targets. */
  exclude?: string;
  /** Where the thing is now: browsing starts there, and moving there would change nothing. */
  from: string | null;
  onMove: (folderId: string | null) => Promise<void>;
}) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  // Browse like the drive: a row opens its folder, and the button moves into the one that is open.
  const [at, setAt] = useState<string | null>(from);
  const byId = useMemo(() => new Map(folders.map((f) => [f.id, f])), [folders]);
  const rows = useMemo(
    () =>
      folders
        .filter((f) => f.parentId === at && f.id !== exclude)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [folders, at, exclude],
  );
  const path = useMemo(() => {
    const out: DFolder[] = [];
    for (
      let f = at ? byId.get(at) : undefined;
      f;
      f = f.parentId ? byId.get(f.parentId) : undefined
    )
      out.unshift(f);
    return out;
  }, [at, byId]);

  // No scrollbar: the list fades at an edge that has more rows beyond it.
  const list = useRef<HTMLUListElement>(null);
  const [fade, setFade] = useState({ top: false, bottom: false });
  const updateFade = () => {
    const el = list.current;
    if (!el) return;
    const top = el.scrollTop > 1;
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    setFade((f) => (f.top === top && f.bottom === bottom ? f : { top, bottom }));
  };
  useEffect(updateFade, [rows, open]);

  const move = async () => {
    setBusy(true);
    try {
      await onMove(at);
      onOpenChange(false);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("Move to…")}
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            {t("Cancel")}
          </Button>
          <Button onClick={move} disabled={busy || at === from}>
            {busy && <Loader2Icon className="animate-spin" />} {t("Move here")}
          </Button>
        </>
      }
    >
      <div className="grid gap-3">
        <nav
          aria-label={t("Folders")}
          className="flex min-h-5 flex-wrap items-center gap-1 text-sm text-muted-foreground"
        >
          {[null, ...path].map((f, i, all) => (
            <span key={f?.id ?? "root"} className="flex min-w-0 items-center gap-1">
              {i > 0 && <ChevronRightIcon className="size-3.5 shrink-0" />}
              <button
                type="button"
                onClick={() => setAt(f?.id ?? null)}
                className={cn(
                  "truncate rounded-sm outline-none hover:text-foreground focus-visible:underline",
                  i === all.length - 1 && "font-semibold text-foreground",
                )}
              >
                {f ? f.name : t("My drive")}
              </button>
            </span>
          ))}
        </nav>
        <ul
          ref={list}
          onScroll={updateFade}
          style={{
            maskImage: `linear-gradient(to bottom, ${fade.top ? "transparent, #000 2rem" : "#000, #000"}, ${fade.bottom ? "#000 calc(100% - 2rem), transparent" : "#000, #000"})`,
          }}
          className="-mx-3 no-scrollbar flex h-[min(22rem,calc(100dvh-20rem))] flex-col gap-0.5 overflow-y-auto"
        >
          {rows.length === 0 && (
            <li className="px-3 py-10 text-center text-sm text-muted-foreground">
              {t("No folders in here")}
            </li>
          )}
          {rows.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => setAt(f.id)}
                className="group flex h-13 w-full items-center gap-3.5 rounded-xl px-3 text-left transition-colors hover:bg-muted"
              >
                <FileGlyph kind="folder" className="size-8" />
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </ResponsiveDialog>
  );
}

// -------------------------------------------------------------- note dialog

export function NoteDialog({
  open,
  onOpenChange,
  folderId,
  item,
  shares = [],
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  folderId: string | null;
  /** An existing note to edit; without one the dialog starts a new note. */
  item?: DItem | null;
  /** The note's share links; they carry over to the saved text where they can. */
  shares?: DShare[];
}) {
  const { masterKey } = useSession();
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const { t, tn } = useI18n();
  const editing = !!item;
  useEffect(() => {
    if (!open) return;
    if (!item) {
      setTitle("");
      setBody("");
      return;
    }
    let cancelled = false;
    setTitle(item.name);
    setBody("");
    setLoading(true);
    downloadToBlob({ ...itemBlobOpts(item) })
      .then(async (blob) => {
        if (!cancelled) setBody(await blob.text());
      })
      .catch((e) => {
        if (cancelled) return;
        toast.error((e as Error).message);
        onOpenChange(false);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // Reload only when another note is opened, not when the open one re-renders.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open, item?.id]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || !masterKey || loading) return;
    setBusy(true);
    try {
      const name = title.trim() || item?.name || t("Note {date}", { date: noteStamp() });
      if (item) {
        const { revoked } = await replaceNote({ item, name, text: body, masterKey, shares });
        if (revoked > 0)
          toast.warning(
            tn(
              revoked,
              "{n} share link could not be carried over and was turned off",
              "{n} share links could not be carried over and were turned off",
            ),
          );
      } else {
        await storeItem({
          kind: "text",
          name,
          type: "text/plain",
          blob: new Blob([body], { type: "text/plain;charset=utf-8" }),
          masterKey,
          folderId,
        });
      }
      await qc.invalidateQueries({ queryKey: ["drive"] });
      toast.success(editing ? t("Note updated") : t("Note encrypted and saved"));
      onOpenChange(false);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      title={editing ? t("Edit note") : t("New private note")}
      className="sm:max-w-lg"
    >
      <form onSubmit={save} className="grid gap-3">
        <Input
          placeholder={t("Title")}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={200}
        />
        <Textarea
          placeholder={loading ? t("Decrypting…") : t("Anything you want to keep private…")}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          disabled={loading}
          className="no-scrollbar max-h-[45vh] min-h-48 font-mono text-sm"
          autoFocus
        />
        {editing && shares.some((l) => !canCarryOver(l)) && (
          <p className="rounded-xl bg-muted/50 px-3.5 py-2.5 text-xs text-muted-foreground">
            {t("Some of this note's share links can't be updated, so saving turns them off.")}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Cancel")}
          </Button>
          <Button type="submit" disabled={busy || loading || !body.trim()}>
            {busy && <Loader2Icon className="animate-spin" />} {t("Encrypt & save")}
          </Button>
        </div>
      </form>
    </ResponsiveDialog>
  );
}

// ----------------------------------------------------------- preview dialog

const PREVIEWABLE = /^(image\/|video\/|audio\/|text\/|application\/json)/;
export const canPreview = (item: DItem) =>
  !item.broken &&
  (item.kind === "text" || (PREVIEWABLE.test(item.type) && item.size < 50 * 1024 * 1024));

export function PreviewDialog({
  item,
  onOpenChange,
  onEdit,
}: {
  item: DItem | null;
  onOpenChange: (o: boolean) => void;
  onEdit?: (item: DItem) => void;
}) {
  const [state, setState] = useState<{ url?: string; text?: string; progress: number } | null>(
    null,
  );
  const { copy, copied } = useCopy();
  const { t } = useI18n();

  const previewable = !!item && canPreview(item);

  useEffect(() => {
    if (!item || !canPreview(item)) return;
    let url: string | undefined;
    let cancelled = false;
    setState({ progress: 0 });
    downloadToBlob({
      ...itemBlobOpts(item),
      onProgress: (p) => !cancelled && setState({ progress: p }),
    })
      .then(async (blob) => {
        if (cancelled) return;
        if (
          item.kind === "text" ||
          item.type.startsWith("text/") ||
          item.type === "application/json"
        ) {
          setState({ text: await blob.text(), progress: 1 });
        } else {
          url = URL.createObjectURL(blob);
          setState({ url, progress: 1 });
        }
      })
      .catch((e) => {
        toast.error((e as Error).message);
        onOpenChange(false);
      });
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [item, onOpenChange]);

  if (!item) return null;
  return (
    <ResponsiveDialog
      open={!!item}
      onOpenChange={onOpenChange}
      title={<span className="block truncate pr-6">{item.name}</span>}
      description={`${formatBytes(item.size)} · ${t("added {when}", { when: relativeTime(item.createdAt) })}`}
      className="sm:max-w-3xl"
    >
      <div className="grid gap-4">
        {!previewable ? (
          <div className="grid justify-items-center gap-3 rounded-2xl bg-muted/50 px-6 py-14 text-center">
            <FileGlyph kind={item.kind} type={item.type} name={item.name} className="size-16" />
            <div className="min-w-0">
              <p className="max-w-full truncate font-medium">{item.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.broken ? t("Can't be decrypted") : t("No preview available for this file")}
              </p>
            </div>
          </div>
        ) : !state || (state.url === undefined && state.text === undefined) ? (
          <div className="grid h-64 place-items-center rounded-2xl bg-muted/50">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2Icon className="size-4 animate-spin" /> {t("Decrypting…")}{" "}
              <ProgressPercent value={state?.progress ?? 0} />
            </span>
          </div>
        ) : state.text !== undefined ? (
          <pre className="max-h-[60vh] overflow-auto rounded-2xl border bg-muted/40 p-4 font-mono text-sm break-words whitespace-pre-wrap">
            {state.text}
          </pre>
        ) : item.type.startsWith("image/") ? (
          <img
            src={state.url}
            alt={item.name}
            className="max-h-[65vh] w-full rounded-2xl bg-muted object-contain"
          />
        ) : item.type.startsWith("video/") ? (
          <video
            src={state.url}
            controls
            autoPlay
            className="max-h-[65vh] w-full rounded-2xl bg-black"
          />
        ) : (
          <audio src={state.url} controls autoPlay className="w-full" />
        )}
        <div className="flex flex-wrap justify-end gap-2">
          {item.kind === "text" && onEdit && state?.text !== undefined && (
            <Button variant="outline" onClick={() => onEdit(item)}>
              <PencilIcon /> {t("Edit")}
            </Button>
          )}
          {state?.text !== undefined && (
            <Button variant="outline" onClick={() => copy(state.text!, t("Copied"))}>
              {copied === state.text ? <CheckIcon /> : <CopyIcon />} {t("Copy")}
            </Button>
          )}
          <Button onClick={() => downloadItem(item)} disabled={item.broken}>
            <DownloadIcon /> {t("Download")}
          </Button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}

// ------------------------------------------------------------- share dialog

export type ShareTarget = { type: "item"; item: DItem } | { type: "folder"; folder: DFolder };

const LINK_ROLES = [
  { label: "Can view", hint: "Open and download what is in the folder", value: 0 },
  {
    label: "Can view and add files",
    hint: "Also upload into the folder; everyone with the link sees it",
    value: 1,
  },
] as const;

export function ShareDialog({
  target,
  drive,
  onOpenChange,
}: {
  target: ShareTarget | null;
  drive: Drive | undefined;
  onOpenChange: (o: boolean) => void;
}) {
  const { masterKey, me } = useSession();
  const qc = useQueryClient();
  const maxExpiry = me?.billing?.free ? me.billing.free.shareDays * 86400 : undefined;
  const [opts, setOpts] = useState(defaultShareOptions(7 * 86400));
  const [created, setCreated] = useState<CreatedShare | null>(null);
  const [creating, setCreating] = useState(false);
  const [composing, setComposing] = useState(false);
  // What someone holding a folder link may do: 0 view, 1 view and add files.
  const [role, setRole] = useState(0);
  const { t, tn } = useI18n();
  const key = target ? (target.type === "item" ? target.item.id : target.folder.id) : null;

  useEffect(() => {
    setCreated(null);
    setOpts(defaultShareOptions(7 * 86400));
    setComposing(false);
    setRole(0);
    if (key) track("share-dialog-opened");
  }, [key]);

  if (!target) return null;
  const isFolder = target.type === "folder";
  const name = isFolder ? target.folder.name : target.item.name;
  const shares =
    (isFolder
      ? drive?.sharesByFolder.get(target.folder.id)
      : drive?.sharesByItem.get(target.item.id)) ?? [];
  const fileCount = isFolder && drive ? collectFolder(drive, target.folder).length : 0;
  const showForm = composing || shares.length === 0;

  const create = async () => {
    const o = toShareOptions(opts);
    if (opts.usePassword && !o.password)
      return toast.error(t("Enter a password or turn the option off"));
    setCreating(true);
    try {
      const s = isFolder
        ? await shareFolder(drive!, target.folder, o, masterKey!, role === 1)
        : await createShare(target.item.id, target.item.fileKey!, o, { masterKey });
      setCreated(s);
      setComposing(false);
      track("share-created");
      qc.invalidateQueries({ queryKey: ["drive"] });
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <ResponsiveDialog
      open={!!target}
      onOpenChange={onOpenChange}
      title={
        <span className="flex min-w-0 items-center gap-3 pr-6">
          {isFolder ? (
            <FileGlyph kind="folder" className="size-9 rounded-lg" />
          ) : (
            <FileGlyph
              kind={target.item.kind}
              type={target.item.type}
              name={target.item.name}
              className="size-9 rounded-lg"
            />
          )}
          <span className="min-w-0">
            <span className="block text-xs font-normal text-muted-foreground">
              {isFolder
                ? `${t("Share folder")} · ${tn(fileCount, "{n} file", "{n} files")}`
                : t("Share file")}
            </span>
            <span className="block truncate">{name}</span>
          </span>
        </span>
      }
      className="sm:max-w-lg"
    >
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
        {created ? (
          <>
            <ShareResult
              share={created}
              hasPassword={opts.usePassword}
              maxViews={opts.maxViews || null}
            />
            <Button variant="secondary" onClick={() => setCreated(null)}>
              {t("Done")}
            </Button>
          </>
        ) : showForm ? (
          <>
            {isFolder && (
              <p className="rounded-xl bg-muted/50 px-3.5 py-2.5 text-xs text-muted-foreground">
                {t(
                  "Shares the folder and its subfolders. The link follows the folder: what you add or remove shows up once your drive has been open in a browser.",
                )}
              </p>
            )}
            {isFolder && (
              <OptionPicker
                label="Anyone with the link"
                icon={UsersIcon}
                value={role}
                options={LINK_ROLES}
                onChange={setRole}
              />
            )}
            <ShareOptionsFields value={opts} onChange={setOpts} maxExpiry={maxExpiry} />
            <div className="flex justify-end gap-2">
              {shares.length > 0 && (
                <Button variant="ghost" onClick={() => setComposing(false)}>
                  {t("Back")}
                </Button>
              )}
              <Button
                onClick={create}
                disabled={creating || (isFolder && fileCount === 0 && role === 0)}
              >
                {creating ? <Loader2Icon className="animate-spin" /> : <PlusIcon />}{" "}
                {t("Create link")}
              </Button>
            </div>
          </>
        ) : (
          <>
            <ShareList shares={shares} />
            <Button variant="secondary" onClick={() => setComposing(true)}>
              <PlusIcon /> {t("New link")}
            </Button>
          </>
        )}
      </div>
    </ResponsiveDialog>
  );
}

export function ShareList({ shares, names }: { shares: DShare[]; names?: Map<string, DItem> }) {
  const qc = useQueryClient();
  const { copy, copied } = useCopy();
  const [revoking, setRevoking] = useState<DShare | null>(null);
  const { t, tn } = useI18n();

  const revoke = async (s: DShare) => {
    try {
      await api(`/api/shares/${s.id}`, { method: "DELETE" });
      await qc.invalidateQueries({ queryKey: ["drive"] });
      toast.success(t("Link revoked — it can no longer be opened"));
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <>
      <ul className="grid gap-2">
        {shares.map((s) => {
          const item = names?.get(s.itemId);
          const viewsLabel =
            s.maxViews === 1
              ? t("one view")
              : s.maxViews
                ? t("{n} / {max} views", { n: s.views, max: s.maxViews })
                : tn(s.views, "{n} view", "{n} views");
          return (
            <li
              key={s.id}
              className="flex items-center gap-4 rounded-2xl bg-muted px-4 py-3.5 sm:px-5"
            >
              {item && (
                <FileGlyph kind={item.kind} type={item.type} name={item.name} className="size-11" />
              )}
              <div className="min-w-0 flex-1">
                {item ? (
                  <>
                    <p className="truncate font-medium">{item.name}</p>
                    <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
                      /s/{s.id}
                    </p>
                  </>
                ) : (
                  <p className="truncate font-mono text-sm font-medium">/s/{s.id}</p>
                )}
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5",
                      s.maxViews === 1 && "text-coral",
                    )}
                    title={viewsLabel}
                    aria-label={viewsLabel}
                  >
                    {s.maxViews === 1 ? (
                      <FlameIcon className="size-3.5" />
                    ) : (
                      <EyeIcon className="size-3.5" />
                    )}
                    {s.maxViews ? `${s.views} / ${s.maxViews}` : s.views}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5"
                    title={
                      s.expiresAt
                        ? t("expires {when}", { when: relativeTime(s.expiresAt) })
                        : t("no expiry")
                    }
                  >
                    <TimerIcon className="size-3.5" />
                    {s.expiresAt ? relativeTime(s.expiresAt) : t("no expiry")}
                  </span>
                  {s.hasPassword && (
                    <span
                      className="inline-flex items-center"
                      title={t("password")}
                      aria-label={t("password")}
                    >
                      <KeyRoundIcon className="size-3.5" />
                    </span>
                  )}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                {s.url && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-foreground"
                    onClick={() => copy(s.url!, t("Link copied"))}
                    aria-label={t("Copy link")}
                  >
                    {copied === s.url ? <CheckIcon /> : <CopyIcon />}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => setRevoking(s)}
                  aria-label={t("Revoke link")}
                >
                  <Trash2Icon />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      <ConfirmDialog
        open={!!revoking}
        onOpenChange={(o) => !o && setRevoking(null)}
        title={t("Revoke this link?")}
        description={t(
          "Anyone holding it will no longer be able to open it. The file stays in your drive.",
        )}
        cta={t("Revoke link")}
        onConfirm={() => revoke(revoking!)}
      />
    </>
  );
}

// ----------------------------------------------------------- confirm dialog

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  cta,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  description: string;
  cta: string;
  onConfirm: () => Promise<void> | void;
}) {
  const { t } = useI18n();
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("Cancel")}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => void onConfirm()}>
            {cta}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
