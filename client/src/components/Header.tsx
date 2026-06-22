import { PlusIcon } from "@radix-ui/react-icons";
import styles from "./Header.module.css";
import { Button } from "./Button";

type HeaderProps = {
    children: React.ReactNode;
    onItemAdd: (label: string) => void;
};

export const Header = (props: HeaderProps) => {
    const { children, onItemAdd } = props;

    return (
        <header className={styles.header}>
            <h1>{children}</h1>
            <Button variant="primary" round aria-label="Add item" onClick={() => onItemAdd("")}>
                <PlusIcon />
            </Button>
        </header>
    );
};
