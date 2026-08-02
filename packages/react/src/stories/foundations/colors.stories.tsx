import type { Meta, StoryObj } from "@storybook/react";
import { ColorSwatch, Section } from "./_helpers";
import { colorTokens } from "./tokens";

const meta: Meta = {
  title: "Foundations/Colors",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

function ColorGroup({
  title,
  group,
}: {
  title: string;
  group: "core" | "sidebar" | "chart";
}) {
  const tokens = colorTokens.filter((t) => t.group === group);
  return (
    <Section title={title}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {tokens.map((token) => (
          <ColorSwatch key={token.name} name={token.name} cssVar={token.cssVar} />
        ))}
      </div>
    </Section>
  );
}

export const All: Story = {
  render: () => (
    <div className="flex w-full flex-col gap-10">
      <p className="max-w-2xl text-sm text-muted-foreground">
        Live CSS variables from globals.css. Toggle light/dark in the Storybook toolbar.
      </p>
      <ColorGroup title="Core" group="core" />
      <ColorGroup title="Sidebar" group="sidebar" />
      <ColorGroup title="Chart" group="chart" />
    </div>
  ),
};
