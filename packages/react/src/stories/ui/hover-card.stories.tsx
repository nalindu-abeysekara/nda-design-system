import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

const meta: Meta<typeof HoverCard> = { title: "UI/HoverCard", component: HoverCard };
export default meta;
type Story = StoryObj<typeof HoverCard>;
export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" />}>@nda</HoverCardTrigger>
      <HoverCardContent className="w-64">Design system components powered by shadcn.</HoverCardContent>
    </HoverCard>
  ),
};
