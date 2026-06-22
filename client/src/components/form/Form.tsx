import { CheckIcon, EraserIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import styles from "./Form.module.css";

import { Input } from "./Input";
import { Button } from "../Button";

type FormProps = {
    initialValue: string;
    onSubmit: (value: string) => void;
    onCancel: () => void;
};

export const Form = (props: FormProps) => {
    const { initialValue, onSubmit, onCancel } = props;

    const [inputValue, setInputValue] = useState(initialValue);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = inputValue.trim();
        if (!trimmed) {
            setError("Item label cannot be empty");
            return;
        }
        setError(null);
        onSubmit(trimmed);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.fieldGroup}>
                <Input
                    value={inputValue}
                    onValueChange={(value) => {
                        setInputValue(value);
                        setError(null);
                    }}
                />
                {error && (
                    <span role="alert" className={styles.error}>
                        {error}
                    </span>
                )}
                <Button
                    variant="icon"
                    type="button"
                    aria-label="Clear"
                    onClick={() => {
                        setInputValue("");
                        setError(null);
                    }}
                >
                    <EraserIcon />
                </Button>
            </div>
            <div className={styles.actions}>
                <Button type="button" onClick={onCancel}>
                    Cancel
                </Button>
                <Button type="submit" aria-label="Submit">
                    Submit
                </Button>
            </div>
        </form>
    );
};
