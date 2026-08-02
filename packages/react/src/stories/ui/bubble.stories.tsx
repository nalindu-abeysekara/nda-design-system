import type { Meta, StoryObj } from "@storybook/react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";

const meta: Meta<typeof Bubble> = { title: "UI/Bubble", component: Bubble };
export default meta;
type Story = StoryObj<typeof Bubble>;
export const Default: Story = {
  render: () => (
    <BubbleGroup className="w-80">
      <Bubble>
        <BubbleContent>Hey — ready to review the design system?</BubbleContent>
      </Bubble>
      <Bubble>
        <BubbleContent>Yes, Storybook looks great.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
};
