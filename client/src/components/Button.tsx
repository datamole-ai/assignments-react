import { forwardRef } from "react";
import styles from "./Button.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "icon" | "primary";
    round?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
    const { variant = "default", round = false, className, ...rest } = props;

    const classes = [
        styles.button,
        styles[variant],
        round && styles.round,
        className,
    ].filter(Boolean).join(" ");

    return <button ref={ref} className={classes} {...rest} />;
});

Button.displayName = "Button";
