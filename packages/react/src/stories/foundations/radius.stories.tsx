import type { Meta, StoryObj } from "@storybook/react";
import { Section, TokenMeta } from "./_helpers";
import { radiusTokens } from "./tokens";

const meta: Meta = {
  title: "Foundations/Radius",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <Section
      title="Radius"
      description="Derived from --radius (0.45rem) via the Tailwind @theme scale."
    >
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {radiusTokens.map((token) => (
          <div key={token.name} className="flex flex-col gap-3">
            <div
              className="flex h-24 items-center justify-center border bg-card text-sm font-medium shadow-sm"
              style={{ borderRadius: token.value }}
            >
              {token.name}
            </div>
            <TokenMeta
              label={token.name}
              value={token.value}
              note={token.note}
            />
          </div>
        ))}
      </div>
    </Section>
  ),
};
