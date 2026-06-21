import { CheckIcon, Cross1Icon } from "@radix-ui/react-icons";
import { useState } from "react";
import styles from "./Form.module.css";

import { Input } from "./Input";

type FormProps = {
    initialValue: string;
    onSubmit: (value: string) => void;
    onCancel: () => void;
};

export const Form = (props: FormProps) => {
    const { initialValue, onSubmit, onCancel } = props;

    const [inputValue, setInputValue] = useState(initialValue);

    return (
        <form
            className={styles.form}
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(inputValue);
            }}
        >
            <Input value={inputValue} onValueChange={(value) => setInputValue(value)} />
            <button type="button" onClick={() => setInputValue("")}>
                <Cross1Icon />
            </button>
            <button type={"submit"}>
                <CheckIcon />
            </button>
        </form>
    );
};
