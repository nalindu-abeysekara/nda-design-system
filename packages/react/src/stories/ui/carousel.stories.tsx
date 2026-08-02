import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const meta: Meta<typeof Carousel> = { title: "UI/Carousel", component: Carousel };
export default meta;
type Story = StoryObj<typeof Carousel>;
export const Default: Story = {
  render: () => (
    <Carousel className="w-72">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, i) => (
          <CarouselItem key={i}>
            <Card><CardContent className="flex h-40 items-center justify-center p-6">Slide {i + 1}</CardContent></Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious /><CarouselNext />
    </Carousel>
  ),
};
