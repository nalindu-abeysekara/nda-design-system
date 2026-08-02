import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";

const meta: Meta<typeof Message> = { title: "UI/Message", component: Message };
export default meta;
type Story = StoryObj<typeof Message>;
export const Default: Story = {
  render: () => (
    <Message className="w-96">
      <MessageAvatar>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="User" />
          <AvatarFallback>ND</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <div>
        <MessageHeader>Nalindu</MessageHeader>
        <MessageContent>Shipping the NDA component gallery today.</MessageContent>
      </div>
    </Message>
  ),
};
