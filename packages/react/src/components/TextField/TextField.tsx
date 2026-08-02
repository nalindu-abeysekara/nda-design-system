import { clsx } from "clsx";
import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import "./TextField.css";

export type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> & {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  size?: "sm" | "md" | "lg";
};

export function TextField({
  label,
  hint,
  error,
  size = "md",
  className,
  id,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <label
      className={clsx(
        "nda-textfield",
        `nda-textfield--${size}`,
        error && "nda-textfield--error",
        className,
      )}
      htmlFor={inputId}
    >
      <span className="nda-textfield__label">{label}</span>
      <input
        id={inputId}
        className="nda-textfield__input"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {hint ? (
        <span id={hintId} className="nda-textfield__hint">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className="nda-textfield__error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
