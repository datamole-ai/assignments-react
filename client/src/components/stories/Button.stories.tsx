import { Meta, StoryObj } from "@storybook/react-vite";
import { PlusIcon, Pencil1Icon, TrashIcon, Cross1Icon, CheckIcon } from "@radix-ui/react-icons";

import { Button } from "../Button";

const meta = {
    title: "Button",
    component: Button,
} as Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
    args: {
        children: "Default",
    },
};

export const Primary: Story = {
    args: {
        variant: "primary",
        children: "Primary",
    },
};

export const PrimaryRound: Story = {
    args: {
        variant: "primary",
        round: true,
        children: <PlusIcon />,
    },
};

export const Icon: Story = {
    args: {
        variant: "icon",
        children: <Pencil1Icon />,
    },
};

export const IconVariants: Story = {
    render: () => (
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Button variant="icon"><PlusIcon /></Button>
            <Button variant="icon"><Pencil1Icon /></Button>
            <Button variant="icon"><TrashIcon /></Button>
            <Button variant="icon"><Cross1Icon /></Button>
            <Button variant="icon"><CheckIcon /></Button>
        </div>
    ),
};

export const AllVariants: Story = {
    render: () => (
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Button>Default</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="primary" round><PlusIcon /></Button>
            <Button variant="icon"><Pencil1Icon /></Button>
        </div>
    ),
};
