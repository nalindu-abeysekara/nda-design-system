import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const meta: Meta<typeof Popover> = { title: "UI/Popover", component: Popover };
export default meta;
type Story = StoryObj<typeof Popover>;
export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open</PopoverTrigger>
      <PopoverContent className="w-64">Place content in a floating panel.</PopoverContent>
    </Popover>
  ),
};
