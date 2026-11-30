import React from "react";
import styles from "./Button.module.css";

type ButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "submit" | "reset";
};

export const Button = (props: ButtonProps) => {
    const { children, onClick, type } = props;

    return (
        <button className={styles.button} onClick={onClick} type={type}>
            {children}
        </button>
    );
};
