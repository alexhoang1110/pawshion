import styles from "./SeasonalBadge.module.css";

export default function SeasonalBadge() {
  return <span className={styles.badge}><span aria-hidden="true">✦</span> Season specialty</span>;
}
