import Link from "next/link";
import Image from "next/image";
import styles from "./Logo.module.css";

type LogoProps = {
  href?: string;
};

export default function Logo({ href = "/" }: LogoProps) {
  return (
    <Link href={href} className={styles.logo} aria-label="Smoove Network">
      <Image src="/logo.png" alt="Smoove Network" width={186} height={58} priority />
    </Link>
  );
}
