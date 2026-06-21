import { useState } from "react";
import { Container } from "./components/Container";
import { Layout } from "./components/Layout";
import { List } from "./components/List";
import { ListItem } from "./components/ListItem";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AddItemDialog } from "./components/AddItemDialog";
import { EditItemDialog } from "./components/EditItemDialog";
import { useItems } from "./hooks/useItems";
import { api } from "./api";
import './global.css';

export const App = () => {
    const { items, isLoading, error, refetch } = useItems();
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingItem, setEditingItem] = useState<{ id: number; label: string } | null>(null);

    const todoCount = items.filter((item) => !item.isDone).length;
    const doneCount = items.filter((item) => item.isDone).length;

    const handleAddItem = async (label: string) => {
        await api.createItem(label);
        await refetch();
        setShowAddForm(false);
    };

    const handleEditItem = async (label: string) => {
        if (!editingItem) return;
        await api.updateItem(editingItem.id, { label });
        await refetch();
        setEditingItem(null);
    };

    return (
        <Container>
            <Layout>
                <Header onItemAdd={() => setShowAddForm(true)}>To Do app</Header>
                <AddItemDialog open={showAddForm} onOpenChange={setShowAddForm} onSubmit={handleAddItem} />
                <EditItemDialog
                    open={editingItem !== null}
                    initialValue={editingItem?.label ?? ""}
                    onOpenChange={(open) => { if (!open) setEditingItem(null); }}
                    onSubmit={handleEditItem}
                />
                <List>
                    {isLoading && <p>Loading...</p>}
                    {error && <p>Error: {error}</p>}
                    {!isLoading && !error && [...items]
                        .sort((a, b) => {
                            if (a.isDone !== b.isDone) return a.isDone ? 1 : -1;
                            return b.createdAt - a.createdAt;
                        })
                        .map((item) => (
                        <ListItem
                            key={item.id}
                            label={item.label}
                            isDone={item.isDone}
                            onItemLabelEdit={() => setEditingItem({ id: item.id, label: item.label })}
                            onItemDoneToggle={async (isDone) => {
                                await api.updateItem(item.id, { isDone: Boolean(isDone) });
                                await refetch();
                            }}
                            onItemDelete={async () => {
                                await api.deleteItem(item.id);
                                await refetch();
                            }}
                        />
                    ))}
                </List>
                <Footer todoItems={todoCount} doneItems={doneCount} />
            </Layout>
        </Container>
    );
};
