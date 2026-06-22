import { action } from "storybook/actions";
import { Meta, StoryObj } from "@storybook/react-vite";

import { Layout } from "../Layout";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { List } from "../List";
import { ListItem, ListItemProp } from "../ListItem";

const meta = {
    title: "Layout",
    component: Layout,
} as Meta<typeof Layout>;
export default meta;

type Story = StoryObj<typeof Layout>;

const emptyHandlers: Pick<ListItemProp, "onItemLabelEdit" | "onItemDoneToggle" | "onItemDelete"> = {
    onItemLabelEdit: action("Edit requested"),
    onItemDoneToggle: action("Done state change requested"),
    onItemDelete: action("Removal requested"),
};

export const Default: Story = {
    render: () => (
        <Layout>
            <Header onItemAdd={action("Add item")}>To Do app</Header>
            <List>
                <ListItem {...emptyHandlers} label="Buy groceries" isDone={false} />
                <ListItem {...emptyHandlers} label="Walk the dog" isDone={false} />
                <ListItem {...emptyHandlers} label="Clean the house" isDone={true} />
            </List>
            <Footer todoItems={2} doneItems={1} />
        </Layout>
    ),
};

export const Empty: Story = {
    render: () => (
        <Layout>
            <Header onItemAdd={action("Add item")}>To Do app</Header>
            <List>{null}</List>
            <Footer />
        </Layout>
    ),
};
