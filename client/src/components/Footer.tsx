import React from "react";
import styles from "./Footer.module.css";

type FooterProps = {
    todoItems?: number;
    doneItems?: number;
};

export const Footer = (props: FooterProps) => {
    const { todoItems, doneItems } = props;

    return (
        <footer className={styles.footer}>
            <span>Todo: {todoItems}</span>
            <span>Done: {doneItems}</span>
        </footer>
    );
};
