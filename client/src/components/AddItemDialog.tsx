import * as Dialog from "@radix-ui/react-dialog";
import { Cross1Icon } from "@radix-ui/react-icons";
import { Form } from "./form";
import { Button } from "./Button";
import styles from "./Dialog.module.css";

type AddItemDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (label: string) => void;
};

export const AddItemDialog = (props: AddItemDialogProps) => {
    const { open, onOpenChange, onSubmit } = props;

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className={styles.overlay} />
                <Dialog.Content className={styles.content}>
                    <div className={styles.header}>
                        <Dialog.Title className={styles.title}>Add new item</Dialog.Title>
                        <Dialog.Close asChild>
                            <Button variant="icon" className={styles.close}>
                                <Cross1Icon />
                            </Button>
                        </Dialog.Close>
                    </div>
                    <Form initialValue="" onSubmit={onSubmit} onCancel={() => onOpenChange(false)} />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
