import { clsx } from "clsx";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article";
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  interactive?: boolean;
};

export function Card({
  as: Comp = "div",
  title,
  description,
  footer,
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Comp
      className={clsx(
        "nda-card",
        interactive && "nda-card--interactive",
        className,
      )}
      {...props}
    >
      {(title || description) && (
        <header className="nda-card__header">
          {title ? <h3 className="nda-card__title">{title}</h3> : null}
          {description ? (
            <p className="nda-card__description">{description}</p>
          ) : null}
        </header>
      )}
      {children ? <div className="nda-card__body">{children}</div> : null}
      {footer ? <footer className="nda-card__footer">{footer}</footer> : null}
    </Comp>
  );
}
