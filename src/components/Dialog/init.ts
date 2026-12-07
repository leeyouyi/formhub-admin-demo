import { ReactNode } from "react";

export enum DialogSize {
  sm = "sm",
  md = "md",
  lg = "lg",
  full = "modal-width-90per",
}

export interface DialogProps {
  show: boolean;
  onClose: () => void;
  onSubmit: () => void;
  size?: DialogSize;
  title?: string;
  isCancleBtn?: boolean;
  cancelBtn?: string;
  confirmBtn?: string;
  header?: ReactNode;
  footer?: ReactNode;
  onlyConfirm?: boolean;
  children?: ReactNode;
  closeable?: boolean;
  confirmBtnType?: "submit" | "button";
  backgroundClick?: boolean;
}
