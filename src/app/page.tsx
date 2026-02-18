import Link from "next/link";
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
          <div>
            <h1>
              Smoove Network is a multifaceted parent company and creative ecosystem dedicated to
              the intersection of media, technology and social impact.
            </h1>
            <Link href="/about" className={styles.readMore}>
              Read more about us <span>?</span>
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80"
            alt="Smoove team collaborating"
            className={styles.heroImage}
          />
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Our Brands</h2>
          <div className={styles.brandGrid}>
            <article className={styles.brandPrimary}>
              <h3>smoove247</h3>
              <p>
                A New Media &amp; Content Hub <span>?</span>
              </p>
            </article>
            <div className={styles.brandStrip} />
            <div className={styles.brandStripBlue} />
            <div className={styles.brandStripMint} />
          </div>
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

        <section className={styles.contact}>
          <h2>
            Love to hear from you,
            <br />
            Get in touch ??
          </h2>
          <form className={styles.form}>
            <div className={styles.formRow}>
              <label>
                Your Name
                <input type="text" placeholder="Enter your name" />
              </label>
              <label>
                Your Email
                <input type="email" placeholder="Enter your email" />
              </label>
            </div>
            <label>
              Your Message
              <textarea placeholder="Got questions, media inquiries, or want to collaborate? Reach out" />
            </label>
            <div className={styles.formActions}>
              <button type="submit">Just Send ?</button>
              <div>
                <a href="#">EMAIL ?</a>
                <a href="#">PHONE ?</a>
                <a href="#">X ?</a>
                <a href="#">INSTAGRAM ?</a>
              </div>
            </div>
          </form>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
