import { useState } from "react";
import { Container } from "./components/Container";
import { Layout } from "./components/Layout";
import { List } from "./components/List";
import { ListItem } from "./components/ListItem";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AddItemDialog } from "./components/AddItemDialog";
import { useItems } from "./hooks/useItems";
import { api } from "./api";
import './global.css';

export const App = () => {
    const { items, isLoading, error, refetch } = useItems();
    const [showAddForm, setShowAddForm] = useState(false);

    const handleAddItem = async (label: string) => {
        await api.createItem(label);
        await refetch();
        setShowAddForm(false);
    };

    return (
        <Container>
            <Layout>
                <Header onItemAdd={() => setShowAddForm(true)}>To Do app</Header>
                <AddItemDialog open={showAddForm} onOpenChange={setShowAddForm} onSubmit={handleAddItem} />
                <List>
                    {isLoading && <p>Loading...</p>}
                    {error && <p>Error: {error}</p>}
                    {!isLoading && !error && items.map((item) => (
                        <ListItem
                            key={item.id}
                            label={item.label}
                            isDone={item.isDone}
                            onItemLabelEdit={() => {}}
                            onItemDoneToggle={() => {}}
                            onItemDelete={() => {}}
                        />
                    ))}
                </List>
                <Footer />
            </Layout>
        </Container>
    );
};
