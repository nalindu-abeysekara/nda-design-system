import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "@/components/ui/toast";

const meta: Meta = { title: "UI/Toast" };
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <div>
      <Toaster />
      <Button onClick={() => toast.add({ title: "Scheduled for later" })}>
        Show toast
      </Button>
    </div>
  ),
};
