import type { Meta, StoryObj } from "@storybook/react";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const meta: Meta<typeof NativeSelect> = { title: "UI/NativeSelect", component: NativeSelect };
export default meta;
type Story = StoryObj<typeof NativeSelect>;
export const Default: Story = {
  render: () => (
    <NativeSelect className="w-56">
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
    </NativeSelect>
  ),
};
