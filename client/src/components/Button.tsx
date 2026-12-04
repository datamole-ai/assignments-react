import React from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "danger";

type ButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "submit" | "reset";
    /**
     * - `primary`: main / confirming action (add, submit)
     * - `secondary`: neutral action (edit, cancel)
     * - `danger`: destructive action (delete)
     */
    variant?: ButtonVariant;
};

export const Button = (props: ButtonProps) => {
    const { children, onClick, type, variant = "primary" } = props;

    return (
        <button className={`${styles.button} ${styles[variant]}`} onClick={onClick} type={type}>
            {children}
        </button>
    );
};
