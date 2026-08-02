import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-xl font-medium tracking-tight">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function TokenMeta({
  label,
  value,
  note,
}: {
  label: string;
  value?: string;
  note?: string;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="truncate font-medium text-foreground">{label}</span>
      {value ? (
        <code className="truncate font-mono text-[11px] text-muted-foreground">
          {value}
        </code>
      ) : null}
      {note ? (
        <code className="truncate font-mono text-[11px] text-muted-foreground">
          {note}
        </code>
      ) : null}
    </div>
  );
}

function observeThemeAncestors(
  el: HTMLElement,
  onChange: () => void,
): () => void {
  const observer = new MutationObserver(onChange);
  let node: HTMLElement | null = el;
  while (node) {
    observer.observe(node, {
      attributes: true,
      attributeFilter: ["class"],
    });
    node = node.parentElement;
  }
  return () => observer.disconnect();
}

/** Resolve a CSS custom property from an element inside the themed tree. */
export function useResolvedCssVar(
  cssVar: string,
  element: HTMLElement | null,
): string {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!element) return;

    const read = () => {
      setValue(getComputedStyle(element).getPropertyValue(cssVar).trim());
    };

    read();
    return observeThemeAncestors(element, read);
  }, [cssVar, element]);

  return value;
}

export function ColorSwatch({
  name,
  cssVar,
}: {
  name: string;
  cssVar: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tokenValue, setTokenValue] = useState("");
  const [resolvedColor, setResolvedColor] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const read = () => {
      setTokenValue(getComputedStyle(el).getPropertyValue(cssVar).trim());
      setResolvedColor(getComputedStyle(el).backgroundColor);
    };

    read();
    return observeThemeAncestors(el, read);
  }, [cssVar]);

  return (
    <div className="flex items-center gap-3">
      <div
        ref={ref}
        aria-hidden
        className="size-12 shrink-0 rounded-lg border border-border shadow-sm"
        style={{ backgroundColor: `var(${cssVar})` }}
      />
      <TokenMeta
        label={name}
        value={cssVar}
        note={tokenValue || resolvedColor || undefined}
      />
    </div>
  );
}

/** Hook helper when you need a stable ref for useResolvedCssVar. */
export function useElementRef<T extends HTMLElement>(): [
  RefObject<T | null>,
  T | null,
] {
  const ref = useRef<T | null>(null);
  const [element, setElement] = useState<T | null>(null);

  useEffect(() => {
    setElement(ref.current);
  }, []);

  return [ref, element];
}
