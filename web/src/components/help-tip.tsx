import { useRef, useState } from "react";
import { CircleHelpIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * A question mark that holds an explanation, so pages don't have to spell everything out:
 * it opens under the pointer on a computer and with a tap on a phone.
 */
export function HelpTip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const mouse = useRef(false);
  const hover = (on: boolean) => (e: React.PointerEvent) =>
    e.pointerType === "mouse" && setOpen(on);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        type="button"
        aria-label={t("More about this")}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        onPointerDown={(e) => (mouse.current = e.pointerType === "mouse")}
        onClick={(e) => {
          // A mouse has already opened it by hovering; its click must not close it again. A tap toggles.
          if (!mouse.current) return;
          e.preventDefault();
          setOpen(true);
        }}
        className={cn(
          "inline-grid size-6 shrink-0 cursor-help place-items-center rounded-full align-middle text-muted-foreground/70 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:text-foreground",
          className,
        )}
      >
        <CircleHelpIcon className="size-4" />
      </PopoverTrigger>
      <PopoverContent
        side="bottom"
        align="center"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        className="w-auto max-w-72 rounded-xl px-3 py-2.5 text-center text-[0.8125rem] leading-snug text-pretty text-muted-foreground"
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
