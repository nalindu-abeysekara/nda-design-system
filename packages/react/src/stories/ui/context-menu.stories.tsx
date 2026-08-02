import type { Meta, StoryObj } from "@storybook/react";
import {
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger,
} from "@/components/ui/context-menu";

const meta: Meta<typeof ContextMenu> = { title: "UI/ContextMenu", component: ContextMenu };
export default meta;
type Story = StoryObj<typeof ContextMenu>;
export const Default: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-md border border-dashed text-sm">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Back</ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuItem>Save as...</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};
