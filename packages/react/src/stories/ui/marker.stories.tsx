import type { Meta, StoryObj } from "@storybook/react";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { MapPinIcon } from "lucide-react";

const meta: Meta<typeof Marker> = { title: "UI/Marker", component: Marker };
export default meta;
type Story = StoryObj<typeof Marker>;
export const Default: Story = {
  render: () => (
    <Marker>
      <MarkerIcon><MapPinIcon /></MarkerIcon>
      <MarkerContent>San Francisco</MarkerContent>
    </Marker>
  ),
};
