import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@/components/ui/input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  args: { placeholder: "Email address", type: "email" },
};
export default meta;
type Story = StoryObj<typeof Input>;
export const Default: Story = {};
