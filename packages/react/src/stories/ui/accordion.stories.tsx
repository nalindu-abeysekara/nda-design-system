import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const meta: Meta<typeof Accordion> = { title: "UI/Accordion", component: Accordion };
export default meta;
type Story = StoryObj<typeof Accordion>;
export const Default: Story = {
  render: () => (
    <Accordion className="w-80">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows WAI-ARIA patterns.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes. It uses the NDA shadcn preset.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
