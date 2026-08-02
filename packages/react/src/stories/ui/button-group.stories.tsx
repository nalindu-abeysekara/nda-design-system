import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const meta: Meta<typeof ButtonGroup> = { title: "UI/ButtonGroup", component: ButtonGroup };
export default meta;
type Story = StoryObj<typeof ButtonGroup>;
export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  ),
};
