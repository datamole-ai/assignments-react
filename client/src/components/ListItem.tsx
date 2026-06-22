import { Pencil1Icon, TrashIcon } from "@radix-ui/react-icons";
import styles from "./ListItem.module.css";

import { Checkbox } from "./Checkbox";
import { Button } from "./Button";

export type ListItemProp = {
    label: string;
    isDone: boolean;
    onItemLabelEdit: (label: string) => void;
    onItemDoneToggle: (isDone: boolean) => void;
    onItemDelete: () => void;
};

export const ListItem = (props: ListItemProp) => {
    const { label, isDone, onItemLabelEdit, onItemDoneToggle, onItemDelete } = props;

    return (
        <li className={styles.item}>
            <Checkbox checked={isDone} onCheckedChange={onItemDoneToggle} />
            <label className={styles.label}>{label}</label>
            <div className={styles.actions}>
                <Button variant="icon" aria-label="Delete" onClick={() => onItemDelete()}>
                    <TrashIcon />
                </Button>
                <Button variant="icon" aria-label="Edit" onClick={() => onItemLabelEdit(label)}>
                    <Pencil1Icon />
                </Button>
            </div>
        </li>
    );
};
