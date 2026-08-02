import type { Meta, StoryObj } from "@storybook/react";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const meta: Meta<typeof Field> = { title: "UI/Field", component: Field };
export default meta;
type Story = StoryObj<typeof Field>;
export const Default: Story = {
  render: () => (
    <FieldSet className="w-80">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" placeholder="Ada Lovelace" />
          <FieldDescription>This is shown on your profile.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
};
