import type { Meta, StoryObj } from "@storybook/react";
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";

const meta: Meta<typeof Item> = { title: "UI/Item", component: Item };
export default meta;
type Story = StoryObj<typeof Item>;
export const Default: Story = {
  render: () => (
    <Item className="w-80">
      <ItemContent>
        <ItemTitle>Design tokens</ItemTitle>
        <ItemDescription>Semantic colors and radii from the preset.</ItemDescription>
      </ItemContent>
    </Item>
  ),
};
