import { useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { YnCreateCardForm } from "./yn-create-card-form";
import { cn } from "@/lib/utils";
import { FilePlus } from "lucide-react";

interface YnAdminCreateCardModalProps {
  className?: string;
}

export function YnAdminCreateCardModal({
  className,
}: YnAdminCreateCardModalProps) {
  const [open, setOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        onClick={() => setOpen(true)}
        size="lg"
        className={cn(
          "mb-4 w-full cursor-pointer text-lg lg:mb-0 lg:w-auto",
          className,
        )}
      >
        <FilePlus />
        <span>Добавить данетку</span>
      </Button>
      <DialogContent className="max-h-[90svh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center">Создание данетки</DialogTitle>
          <YnCreateCardForm
            onSuccess={() => setOpen(false)}
            onPendingChange={setIsPending}
            mode="create"
          />
        </DialogHeader>
        <DialogFooter>
          <Button
            type="submit"
            form="yn-create-form"
            size="lg"
            className="cursor-pointer"
            disabled={isPending}
          >
            {isPending ? "Создание..." : "Создать"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
