import { createFileRoute } from "@tanstack/react-router";
import { DropComposer } from "@/components/drop-composer";
import { HelpTip } from "@/components/help-tip";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/_app/share")({ component: SharePage });

function SharePage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-16 sm:px-8 sm:pt-8 sm:pb-24">
      <p className="eyebrow">{t("Send a file or a note")}</p>
      <h1 className="mt-1.5 flex items-center gap-2 text-4xl font-semibold tracking-tight">
        {t("Quick share")}
        <HelpTip className="mt-1">
          {t("Drop it here and get a link. Add a password, an expiry or a view limit if you like.")}
        </HelpTip>
      </h1>
      <div className="mt-8">
        <DropComposer />
      </div>
    </div>
  );
}
