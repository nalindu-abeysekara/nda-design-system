import type { Meta, StoryObj } from "@storybook/react";
import {
  MessageScroller, MessageScrollerContent, MessageScrollerItem, MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Message, MessageContent } from "@/components/ui/message";

const meta: Meta = { title: "UI/MessageScroller" };
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <MessageScroller className="h-64 w-80 rounded-lg border">
      <MessageScrollerViewport>
        <MessageScrollerContent>
          {Array.from({ length: 12 }).map((_, i) => (
            <MessageScrollerItem key={i}>
              <Message><MessageContent>Message {i + 1}</MessageContent></Message>
            </MessageScrollerItem>
          ))}
        </MessageScrollerContent>
      </MessageScrollerViewport>
    </MessageScroller>
  ),
};
