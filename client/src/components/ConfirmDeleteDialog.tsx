import * as Dialog from "@radix-ui/react-dialog";
import { Cross1Icon } from "@radix-ui/react-icons";
import { Button } from "./Button";
import styles from "./Dialog.module.css";
import confirmStyles from "./ConfirmDeleteDialog.module.css";

type ConfirmDeleteDialogProps = {
    open: boolean;
    itemLabel: string;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export const ConfirmDeleteDialog = (props: ConfirmDeleteDialogProps) => {
    const { open, itemLabel, onOpenChange, onConfirm } = props;

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className={styles.overlay} />
                <Dialog.Content className={styles.content}>
                    <div className={styles.header}>
                        <Dialog.Title className={styles.title}>Delete item</Dialog.Title>
                        <Dialog.Close asChild>
                            <Button variant="icon" aria-label="Close" className={styles.close}>
                                <Cross1Icon />
                            </Button>
                        </Dialog.Close>
                    </div>
                    <Dialog.Description className={confirmStyles.description}>
                        Are you sure you want to delete &quot;{itemLabel}&quot;?
                    </Dialog.Description>
                    <div className={confirmStyles.actions}>
                        <Dialog.Close asChild>
                            <Button>Cancel</Button>
                        </Dialog.Close>
                        <Dialog.Close asChild>
                            <Button className={confirmStyles.deleteButton} onClick={onConfirm}>
                                Delete
                            </Button>
                        </Dialog.Close>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
