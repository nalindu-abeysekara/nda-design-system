import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import "./Badge.css";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "brand" | "success" | "warning" | "danger" | "info";
};

export function Badge({
  tone = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx("nda-badge", `nda-badge--${tone}`, className)}
      {...props}
    >
      {children}
    </span>
  );
}
