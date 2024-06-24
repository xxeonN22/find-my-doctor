import React from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

interface ModalProps {
  children: React.ReactNode;
  trigger?: React.ReactNode | string;
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerClass?: string;
}

const Modal = ({ children, trigger, className, open = true, onOpenChange, triggerClass }: ModalProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogTrigger asChild className={triggerClass}>
      {trigger}
    </DialogTrigger>
    <DialogContent className={className}>{children}</DialogContent>
  </Dialog>
);

export default Modal;
