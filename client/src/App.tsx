import { Container } from "./components/Container";
import { Layout } from "./components/Layout";
import { List } from "./components/List";
import { ListItem } from "./components/ListItem";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { useItems } from "./hooks/useItems";
import './global.css';

export const App = () => {
    const { items, isLoading, error } = useItems();

    return (
        <Container>
            <Layout>
                <Header onItemAdd={() => console.warn("unimplemented")}>To Do app</Header>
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
