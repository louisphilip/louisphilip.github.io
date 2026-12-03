import styles from "./PageHeader.module.scss";

export default function PageHeader({ title, accent, subtitle }) {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>
                {title}
                {accent && (
                    <>
                        {" "}
                        <span className={styles.accent}>{accent}</span>
                    </>
                )}
            </h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
    );
}
