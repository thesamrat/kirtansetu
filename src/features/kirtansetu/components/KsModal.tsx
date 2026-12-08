import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
}

/** Themed dialog shell with focus trap, Esc and outside-click close from Radix. */
export const KsModal = ({ open, onOpenChange, title, description, className, children }: Props) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <Dialog.Content
        className={cn(
          "ks-root fixed left-1/2 top-1/2 z-[1001] -translate-x-1/2 -translate-y-1/2 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-h-[92vh] overflow-hidden flex flex-col rounded-2xl bg-card text-foreground shadow-2xl border border-primary/25 outline-none",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0",
          className,
        )}
      >
        {/* Bodies render their own visible heading; this one is for screen readers. */}
        <Dialog.Title className="sr-only">{title}</Dialog.Title>
        <Dialog.Description className="sr-only">{description || title}</Dialog.Description>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export const DialogClose = Dialog.Close;
