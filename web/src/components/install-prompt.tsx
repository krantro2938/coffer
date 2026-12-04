import { useEffect, useState } from "react";
import { EllipsisVerticalIcon, ShareIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { isIos, useInstall } from "@/lib/install";

const KEY = "coffer-install-dismissed";
const AGAIN_AFTER = 30 * 86400000; // ask again a month after ✕
const DELAY = 10000; // let people look around first

function dismissedRecently() {
  try {
    return Date.now() - Number(localStorage.getItem(KEY) ?? 0) < AGAIN_AFTER;
  } catch {
    return false;
  }
}

/** Puts an icon where a translated sentence says {icon}. */
function withIcon(text: string, Icon: typeof ShareIcon) {
  const [before, after = ""] = text.split("{icon}");
  return (
    <>
      {before}
      <Icon className="inline size-4 -translate-y-px" />
      {after}
    </>
  );
}

/** An install offer, or a short guide to the browser's menu where there is no offer to show. */
export function InstallPrompt() {
  const { t } = useI18n();
  const { available, canShowHint, native, openInstall, hintOpen, hideHint } = useInstall();
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(dismissedRecently);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), DELAY);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    hideHint();
    setDismissed(true);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* storage blocked: hidden for this visit */
    }
  };

  // Opened from a menu it shows right away, even after an earlier ✕.
  if (!canShowHint || !(hintOpen || (available && ready && !dismissed))) return null;
  return (
    <div
      role="dialog"
      aria-label={t("Install the app")}
      // Phones: above the tab bar.
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 flex animate-in items-start gap-3 rounded-2xl border bg-card p-3.5 shadow-soft fade-in slide-in-from-bottom-2 md:inset-x-auto md:right-6 md:bottom-6 md:w-[380px]"
    >
      <img src="/icons/icon-192.png" alt="" className="size-11 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1">
        <p className="text-[0.9375rem] font-medium">{t("Install the app")}</p>
        {native ? (
          <>
            <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted-foreground">
              {t("Its own icon on your home screen, and it opens without the address bar.")}
            </p>
            <Button
              size="sm"
              className="mt-2.5 rounded-full"
              onClick={async () => {
                if ((await openInstall()) === "dismissed") close();
              }}
            >
              {t("Install")}
            </Button>
          </>
        ) : isIos() ? (
          <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted-foreground">
            {withIcon(
              t("Open {icon} “Share” or the browser menu and choose “Add to Home Screen”."),
              ShareIcon,
            )}
          </p>
        ) : (
          <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted-foreground">
            {withIcon(
              t("In the browser menu {icon} find “Install app” or “Add to Home screen”."),
              EllipsisVerticalIcon,
            )}
          </p>
        )}
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={close}
        className="-mt-1 -mr-1 size-8 shrink-0 rounded-full text-muted-foreground"
        aria-label={t("Not now")}
      >
        <XIcon />
      </Button>
    </div>
  );
}
