import { useMemo, useState } from "react";
import { Container } from "./components/Container";
import { Layout } from "./components/Layout";
import { List } from "./components/List";
import { ListItem } from "./components/ListItem";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ItemFormDialog } from "./components/ItemFormDialog";
import { ConfirmDeleteDialog } from "./components/ConfirmDeleteDialog";
import { useItems } from "./hooks/useItems";
import { api } from "./api";
import "./global.css";

export const App = () => {
    const { items, isLoading, error, refetch } = useItems();
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingItem, setEditingItem] = useState<{ id: number; label: string } | null>(null);
    const [deletingItem, setDeletingItem] = useState<{ id: number; label: string } | null>(null);
    const [mutationError, setMutationError] = useState<string | null>(null);
    const [isMutating, setIsMutating] = useState(false);

    const mutate = async (action: () => Promise<unknown>, onSuccess?: () => void) => {
        if (isMutating) return;
        try {
            setIsMutating(true);
            setMutationError(null);
            await action();
            await refetch();
            onSuccess?.();
        } catch (e) {
            setMutationError(e instanceof Error ? e.message : "Action failed");
        } finally {
            setIsMutating(false);
        }
    };

    const sortedItems = useMemo(
        () =>
            [...items].sort((a, b) => {
                if (a.isDone !== b.isDone) return a.isDone ? 1 : -1;
                return b.createdAt - a.createdAt;
            }),
        [items]
    );

    const todoCount = items.filter((item) => !item.isDone).length;
    const doneCount = items.filter((item) => item.isDone).length;

    const handleAddItem = (label: string) =>
        mutate(
            () => api.createItem(label),
            () => setShowAddForm(false)
        );

    const handleEditItem = (label: string) => {
        if (!editingItem) return;
        mutate(
            () => api.updateItem(editingItem.id, { label }),
            () => setEditingItem(null)
        );
    };

    return (
        <Container>
            <Layout>
                <Header onItemAdd={() => !isMutating && setShowAddForm(true)}>To Do app</Header>
                <ItemFormDialog
                    title="Add new item"
                    open={showAddForm}
                    initialValue=""
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddItem}
                />
                <ItemFormDialog
                    title="Edit item"
                    open={editingItem !== null}
                    initialValue={editingItem?.label ?? ""}
                    onOpenChange={(open) => {
                        if (!open) setEditingItem(null);
                    }}
                    onSubmit={handleEditItem}
                />
                <ConfirmDeleteDialog
                    open={deletingItem !== null}
                    itemLabel={deletingItem?.label ?? ""}
                    onOpenChange={(open) => {
                        if (!open) setDeletingItem(null);
                    }}
                    onConfirm={() => {
                        if (!deletingItem) return;
                        mutate(
                            () => api.deleteItem(deletingItem.id),
                            () => setDeletingItem(null)
                        );
                    }}
                />
                <div>
                    {isLoading && <p>Loading...</p>}
                    {error && <p role="alert">Error: {error}</p>}
                    {mutationError && <p role="alert">Error: {mutationError}</p>}
                </div>
                <List>
                    {!isLoading &&
                        !error &&
                        sortedItems.map((item) => (
                                <ListItem
                                    key={item.id}
                                    label={item.label}
                                    isDone={item.isDone}
                                    onItemLabelEdit={() => !isMutating && setEditingItem({ id: item.id, label: item.label })}
                                    onItemDoneToggle={(isDone) =>
                                        mutate(() =>
                                            isDone ? api.markDone(item.id) : api.updateItem(item.id, { isDone: false })
                                        )
                                    }
                                    onItemDelete={() => !isMutating && setDeletingItem({ id: item.id, label: item.label })}
                                />
                            ))}
                </List>
                <Footer todoItems={todoCount} doneItems={doneCount} />
            </Layout>
        </Container>
    );
};
