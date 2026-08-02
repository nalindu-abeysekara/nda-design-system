import type { Meta, StoryObj } from "@storybook/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const meta: Meta<typeof Select> = { title: "UI/Select", component: Select };
export default meta;
type Story = StoryObj<typeof Select>;
export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56"><SelectValue placeholder="Theme" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
        <SelectItem value="system">System</SelectItem>
      </SelectContent>
    </Select>
  ),
};
