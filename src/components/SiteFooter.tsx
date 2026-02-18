import styles from "./SiteFooter.module.css";

const socials = ["IG", "X", "FB", "YT", "IN", "TG"];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="page-shell">
        <div className={styles.inner}>
          <div className={styles.socials}>
            {socials.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className={styles.links}>
            <a href="#">Terms of service</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
