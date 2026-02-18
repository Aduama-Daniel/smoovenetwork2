import styles from "./SiteFooter.module.css";

const socials = [
  { label: "Instagram", href: "https://instagram.com/smoove_network", icon: "ig" },
  { label: "X", href: "https://x.com/smoove_network", icon: "x" },
  { label: "Facebook", href: "https://facebook.com/smoove_network", icon: "fb" },
  { label: "YouTube", href: "https://youtube.com/@smoove_network", icon: "yt" },
  { label: "LinkedIn", href: "https://linkedin.com/company/smoove_network", icon: "in" },
  { label: "Telegram", href: "https://t.me/smoove_network", icon: "tg" },
];

function SocialIcon({ type }: { type: string }) {
  const common = {
    width: 12,
    height: 12,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "ig") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (type === "x") {
    return (
      <svg {...common}>
        <path d="M4 4l16 16M20 4L4 20" />
      </svg>
    );
  }

  if (type === "fb") {
    return (
      <svg {...common}>
        <path d="M14 4h-2a3 3 0 0 0-3 3v3H7v3h2v7h3v-7h3l1-3h-4V7a1 1 0 0 1 1-1h2V4z" />
      </svg>
    );
  }

  if (type === "yt") {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="M11 10l4 2-4 2z" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (type === "in") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 10v6M8 8v0M12 16v-3a2 2 0 0 1 4 0v3" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M21 3L3 10l7 2 2 7 9-16zM10 12l11-9" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="page-shell">
        <div className={styles.inner}>
          <div className={styles.socials}>
            {socials.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                <SocialIcon type={item.icon} />
              </a>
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
