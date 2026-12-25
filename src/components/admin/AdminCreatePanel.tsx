"use client";

import * as React from "react";
import { PlusIcon } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function AdminCreatePanel({
  title,
  description,
  children,
  triggerLabel = "Add new",
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  triggerLabel?: string;
}) {
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);

  const triggerButton = (
    <Button type="button" size="sm">
      <PlusIcon data-icon="inline-start" />
      {triggerLabel}
    </Button>
  );

  const body = (
    <ScrollArea className="max-h-[min(70vh,32rem)] pr-4">
      <div className="flex flex-col gap-4 pb-4">{children}</div>
    </ScrollArea>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger nativeButton render={triggerButton} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
          <div className="px-4 pb-6">{body}</div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger nativeButton render={triggerButton} />
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        <div className="flex-1 overflow-hidden px-4 pb-4">{body}</div>
      </SheetContent>
    </Sheet>
  );
}