import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const meta: Meta<typeof Collapsible> = { title: "UI/Collapsible", component: Collapsible };
export default meta;
type Story = StoryObj<typeof Collapsible>;
export const Default: Story = {
  render: () => (
    <Collapsible className="w-72 space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">@nda/react</h4>
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>Toggle</CollapsibleTrigger>
      </div>
      <CollapsibleContent className="space-y-2 text-sm text-muted-foreground">
        <p>Token-first shadcn components for the NDA design system.</p>
      </CollapsibleContent>
    </Collapsible>
  ),
};
