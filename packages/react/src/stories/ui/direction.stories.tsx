import type { Meta, StoryObj } from "@storybook/react";
import { DirectionProvider } from "@/components/ui/direction";
import { Button } from "@/components/ui/button";

const meta: Meta<typeof DirectionProvider> = { title: "UI/Direction", component: DirectionProvider };
export default meta;
type Story = StoryObj<typeof DirectionProvider>;
export const Default: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex gap-2"><Button>واحد</Button><Button variant="outline">اثنان</Button></div>
    </DirectionProvider>
  ),
};
