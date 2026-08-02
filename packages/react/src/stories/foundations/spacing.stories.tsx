import type { Meta, StoryObj } from "@storybook/react";
import { Section, TokenMeta } from "./_helpers";
import { spacingTokens } from "./tokens";

const meta: Meta = {
  title: "Foundations/Spacing",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <Section
      title="Spacing"
      description="Common Tailwind spacing steps used by component layouts (1 = 0.25rem)."
    >
      <div className="space-y-3">
        {spacingTokens.map((token) => (
          <div key={token.name} className="flex items-center gap-4">
            <div className="w-28 shrink-0">
              <TokenMeta
                label={`spacing-${token.name}`}
                value={token.rem}
                note={`p-${token.name} / gap-${token.name}`}
              />
            </div>
            <div
              className="h-4 rounded-sm bg-primary"
              style={{ width: token.rem }}
              title={token.rem}
            />
          </div>
        ))}
      </div>
    </Section>
  ),
};
