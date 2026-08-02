import type { Meta, StoryObj } from "@storybook/react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const meta: Meta<typeof AspectRatio> = { title: "UI/AspectRatio", component: AspectRatio };
export default meta;
type Story = StoryObj<typeof AspectRatio>;
export const Default: Story = {
  render: () => (
    <div className="w-80">
      <AspectRatio ratio={16 / 9} className="bg-muted overflow-hidden rounded-lg">
        <img
          src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&q=80"
          alt="Photo"
          className="size-full object-cover"
        />
      </AspectRatio>
    </div>
  ),
};
