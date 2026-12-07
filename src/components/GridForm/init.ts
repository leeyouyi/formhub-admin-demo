import { ReactNode } from "react";

export interface GridFormProps {
  rows: GridRow[];
  children?: ReactNode;
}

export interface GridRow {
  fields: GridField[];
}

export interface GridField {
  title: string | ReactNode;
  required?: boolean;
  child: ReactNode;
  hdStyle?: React.CSSProperties | undefined;
  tdStyle?: React.CSSProperties | undefined;
  show?: boolean;
}
