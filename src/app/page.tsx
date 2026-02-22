import Link from "next/link";
import Image from "next/image";
import BrandsShowcase from "@/components/BrandsShowcase";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import styles from "./page.module.css";

const initiatives = [
  {
    title: "Learn with Smoove",
    body: "Learn With Smoove is a communication-focused platform delivering daily English lessons and practical tips to help young people speak and write with clarity and confidence.",
    details:
      "Through simple, relatable, and easy-to-apply content, we improve vocabulary, grammar, pronunciation, and everyday communication skills across school, work, and leadership spaces.",
    href: "https://whatsapp.com/channel/0029Vb6jt8JICVft1HRUrj3A",
  },
  {
    title: "Girl Talk Diaries",
    body: "Girl Talk Diaries is a safe, expressive platform created to amplify the voices of young women through honest conversations around growth, identity, confidence, and navigating modern life.",
    details:
      "Built on conversation, community, and skill training, it sparks meaningful dialogue, fosters supportive networks, and equips young women with practical tools for personal and professional growth.",
    href: "https://whatsapp.com/channel/0029VbBkfIdA89MZA4F1dG2h",
  },
  {
    title: "Smoove Campus",
    body: "Smoove Campus is our campus-based creative ecosystem connecting tertiary students to real-world opportunities.",
    details:
      "Through structured programs, collaborations, and creative projects, students gain exposure, mentorship, and hands-on experience while building personal brands and professional portfolios.",
    href: "https://whatsapp.com/channel/0029VbB7vygJ3juzOeT0X01D",
    wide: true,
  },
];

export default function Home() {
  return (
    <div>
      <SiteHeader />
      <main className={`page-shell ${styles.main}`}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <h1>
              Smoove Network is a multifaceted parent company and creative ecosystem dedicated to
              the intersection of media, technology and social impact.
            </h1>
          </div>
          <Image
            src="/heroimage-v2.png"
            alt="Smoove team collaborating"
            className={styles.heroImage}
            width={1200}
            height={780}
            priority
          />
          <Link href="/about" className={styles.readMore}>
            Read more about us <span className={styles.angledArrow}>-&gt;</span>
          </Link>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Our Brands</h2>
          <BrandsShowcase />
        </section>

        <section>
          <h2 className={styles.sectionTitleMuted}>Impact Initiatives</h2>
          <div className={styles.initiativeGrid}>
            {initiatives.map((item) => (
              <article
                key={item.title}
                className={`${styles.initiativeCard} ${item.wide ? styles.cardWide : ""}`}
              >
                <span className={styles.pill}>{item.title}</span>
                <p>{item.body}</p>
                <p>{item.details}</p>
                <p>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.joinLink}>
                    Join us <span className={styles.angledArrow}>-&gt;</span>
                  </a>
                </p>
              </article>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
