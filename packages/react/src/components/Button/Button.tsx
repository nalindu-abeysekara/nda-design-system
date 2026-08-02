import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "nda-button",
        `nda-button--${variant}`,
        `nda-button--${size}`,
        fullWidth && "nda-button--full",
        className,
      )}
      {...props}
    >
      {leadingIcon ? (
        <span className="nda-button__icon" aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}
      <span className="nda-button__label">{children}</span>
      {trailingIcon ? (
        <span className="nda-button__icon" aria-hidden="true">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
}
