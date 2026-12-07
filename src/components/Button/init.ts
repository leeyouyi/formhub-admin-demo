export enum ButtonVariant {
  default = "btn-default",
  primary = "btn-primary",
  warning = "btn-warning",
  success = "btn-success",
  secondary = "btn-secondary",
  outlineWarning = "btn-outline-warning",
  outlinePrimary = "btn-outline-primary",
  outlineInfo = "btn-outline-info",
}

export interface ButtonProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  variant?: ButtonVariant;
  text: string;
  icon?: string;
  size?: string;
  iconRight?: boolean;
}
