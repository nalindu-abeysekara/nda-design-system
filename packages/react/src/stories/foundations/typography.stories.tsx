import type { Meta, StoryObj } from "@storybook/react";
import { Section, TokenMeta, useElementRef, useResolvedCssVar } from "./_helpers";
import { typeFamilies, typeSizes, typeWeights } from "./tokens";

const meta: Meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

function FamilyRow({
  name,
  cssVar,
  sample,
}: {
  name: string;
  cssVar: string;
  sample: string;
}) {
  const [ref, element] = useElementRef<HTMLDivElement>();
  const resolved = useResolvedCssVar(cssVar, element);

  return (
    <div ref={ref} className="space-y-2 border-b border-border pb-4 last:border-b-0">
      <p className="text-2xl tracking-tight" style={{ fontFamily: `var(${cssVar})` }}>
        {sample}
      </p>
      <TokenMeta label={name} value={cssVar} note={resolved || undefined} />
    </div>
  );
}

export const Specimens: Story = {
  render: () => (
    <div className="flex w-full flex-col gap-10">
      <Section
        title="Font families"
        description="Inter Variable via @fontsource-variable/inter; mapped to sans, heading, and typeset."
      >
        <div className="space-y-4">
          {typeFamilies.map((family) => (
            <FamilyRow key={family.name} {...family} />
          ))}
        </div>
      </Section>

      <Section title="Size ramp" description="Tailwind text utilities used across components.">
        <div className="space-y-3">
          {typeSizes.map((size) => (
            <div key={size.name} className="flex items-baseline gap-4">
              <code className="w-24 shrink-0 text-xs text-muted-foreground">
                {size.name}
              </code>
              <p className={size.className}>The quick brown fox jumps over the lazy dog.</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Weights">
        <div className="space-y-3">
          {typeWeights.map((weight) => (
            <div key={weight.name} className="flex items-baseline gap-4">
              <code className="w-32 shrink-0 text-xs text-muted-foreground">
                {weight.name} ({weight.weight})
              </code>
              <p className={`text-lg ${weight.className}`}>
                Design systems need clear hierarchy.
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};
