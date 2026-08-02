import type { Meta, StoryObj } from "@storybook/react";
import {
  Attachment, AttachmentContent, AttachmentDescription, AttachmentTitle,
} from "@/components/ui/attachment";

const meta: Meta<typeof Attachment> = { title: "UI/Attachment", component: Attachment };
export default meta;
type Story = StoryObj<typeof Attachment>;
export const Default: Story = {
  render: () => (
    <Attachment className="w-80">
      <AttachmentContent>
        <AttachmentTitle>brief.pdf</AttachmentTitle>
        <AttachmentDescription>245 KB · PDF</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
};
