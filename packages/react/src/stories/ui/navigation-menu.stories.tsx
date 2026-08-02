import type { Meta, StoryObj } from "@storybook/react";
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink,
  NavigationMenuList, NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const meta: Meta<typeof NavigationMenu> = { title: "UI/NavigationMenu", component: NavigationMenu };
export default meta;
type Story = StoryObj<typeof NavigationMenu>;
export const Default: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-64 gap-2 p-2">
              <li><NavigationMenuLink href="#">Introduction</NavigationMenuLink></li>
              <li><NavigationMenuLink href="#">Installation</NavigationMenuLink></li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
