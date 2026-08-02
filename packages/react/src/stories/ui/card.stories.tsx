import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const meta: Meta<typeof Card> = { title: "UI/Card", component: Card };
export default meta;
type Story = StoryObj<typeof Card>;
export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Project</CardTitle>
        <CardDescription>Deploy your design system.</CardDescription>
      </CardHeader>
      <CardContent>Preset b5J5QtDBQ is applied across all primitives.</CardContent>
      <CardFooter><Button>Deploy</Button></CardFooter>
    </Card>
  ),
};
