import { Meta, StoryObj } from "@storybook/react-vite";

import { ListItem } from "../ListItem";

const meta = {
    title: "List Item",
    component: ListItem,
    argTypes: {
        onItemDelete: { action: "removed" },
        onItemLabelEdit: { action: "edited" },
        onItemDoneToggle: { action: "toggled" },
    },
} as Meta<typeof ListItem>;
export default meta;
type Story = StoryObj<typeof ListItem>;
export const ToDo: Story = {
    args: {
        label: "Lorem ipsum dolor",
    },
};
export const Done: Story = {
    args: {
        ...ToDo.args,
        isDone: true,
    },
};
export const HoverToRevealActions: Story = {
    args: {
        label: "Hover over me to see action buttons",
        isDone: false,
    },
    parameters: {
        docs: {
            description: {
                story: "Action buttons (edit, delete) are hidden by default and revealed on hover.",
            },
        },
    },
};
