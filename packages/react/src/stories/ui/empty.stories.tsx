import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

const meta: Meta<typeof Empty> = { title: "UI/Empty", component: Empty };
export default meta;
type Story = StoryObj<typeof Empty>;
export const Default: Story = {
  render: () => (
    <Empty className="w-80 border">
      <EmptyHeader>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try adjusting your filters.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Clear filters</Button></EmptyContent>
    </Empty>
  ),
};
