import styles from './Error.module.css';

type ErrorProps = {
    label: string
}

export const Error = (props: ErrorProps) => <div className={styles.error}>
    {props.label}
</div>