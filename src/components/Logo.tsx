import Link from "next/link";
import styles from "./Logo.module.css";

type LogoProps = {
  href?: string;
};

export default function Logo({ href = "/" }: LogoProps) {
  return (
    <Link href={href} className={styles.logo} aria-label="Smoove Network">
      smoo<span>ve</span>
    </Link>
  );
}
