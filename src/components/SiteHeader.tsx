import Logo from "./Logo";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className="page-shell">
        <div className={styles.inner}>
          <Logo />
        </div>
      </div>
    </header>
  );
}
