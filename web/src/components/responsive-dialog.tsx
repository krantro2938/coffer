import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useIsDesktop } from "@/hooks/use-media-query";
import { isIos } from "@/lib/install";
import { cn } from "@/lib/utils";

/** A centred dialog on desktop and a bottom sheet on phones. */
export function ResponsiveDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  const desktop = useIsDesktop();
  if (desktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className={cn(
            "grid-cols-[minmax(0,1fr)] gap-6 rounded-3xl p-6 shadow-soft ring-foreground/[0.06] duration-300 sm:max-w-[30rem] sm:p-8 data-open:slide-in-from-bottom-2 data-open:zoom-in-[0.98]",
            className,
          )}
        >
          <DialogHeader className="pr-10">
            <DialogTitle className="min-w-0 text-xl font-semibold tracking-tight break-words">
              {title}
            </DialogTitle>
            {description && (
              <DialogDescription className="text-pretty">{description}</DialogDescription>
            )}
          </DialogHeader>
          {children}
          {footer && (
            <DialogFooter className="mx-0 mb-0 rounded-none border-0 bg-transparent p-0">
              {footer}
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    );
  }
  return (
    // Android: the page itself shrinks above the keyboard (viewport meta in __root), so the sheet rises
    // and falls with it. Vaul's own repositioning left the sheet up after the keyboard closed.
    <Drawer open={open} onOpenChange={onOpenChange} repositionInputs={isIos()}>
      <DrawerContent className="rounded-t-3xl">
        {/* One scroll for the whole sheet: with the keyboard up, the title and buttons scroll away
            instead of leaving the form a sliver between them. */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <DrawerHeader className="pt-7 text-left">
            <DrawerTitle className="min-w-0 text-lg font-medium tracking-tight break-words">
              {title}
            </DrawerTitle>
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
          <div className="min-w-0 px-4 pb-2">{children}</div>
          {footer && (
            <DrawerFooter className="pb-[max(1rem,env(safe-area-inset-bottom))]">
              {footer}
            </DrawerFooter>
          )}
          {!footer && <div className="pb-[max(1rem,env(safe-area-inset-bottom))]" />}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
