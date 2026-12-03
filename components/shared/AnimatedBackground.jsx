import styles from "./AnimatedBackground.module.scss";

export default function AnimatedBackground() {
  return (
    <div className={styles.backgroundContainer} aria-hidden="true">
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.blob3} />
    </div>
  );
}
