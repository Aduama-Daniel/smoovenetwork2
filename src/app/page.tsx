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
    body: "Smoove Fest is Ghana's boldest youth-driven festival - an electrifying celebration of music, culture, creativity, and connection. Powered by Smoove Network, this premier event brings together thousands of dreamers, doers, and vibe curators in one epic space.",
  },
  {
    title: "Girl Talk Diaries",
    body: "Smoove Fest is Ghana's boldest youth-driven festival - an electrifying celebration of music, culture, creativity, and connection. Powered by Smoove Network, this premier event brings together thousands of dreamers, doers, and vibe curators in one epic space.",
  },
  {
    title: "Smoove Campus",
    body: "Smoove Fest is Ghana's boldest youth-driven festival - an electrifying celebration of music, culture, creativity, and connection. Powered by Smoove Network, this premier event brings together thousands of dreamers, doers, and vibe curators in one epic space.",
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
            Read more about us <span>-&gt;</span>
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
                <p>
                  We&apos;re all about amplifying voices, celebrating authenticity, and giving the
                  next generation a platform to shine.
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
