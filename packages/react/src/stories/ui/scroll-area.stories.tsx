import type { Meta, StoryObj } from "@storybook/react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const meta: Meta<typeof ScrollArea> = { title: "UI/ScrollArea", component: ScrollArea };
export default meta;
type Story = StoryObj<typeof ScrollArea>;
export const Default: Story = {
  render: () => (
    <ScrollArea className="h-48 w-56 rounded-md border p-3">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i}>
          <div className="py-2 text-sm">Item {i + 1}</div>
          <Separator />
        </div>
      ))}
    </ScrollArea>
  ),
};
