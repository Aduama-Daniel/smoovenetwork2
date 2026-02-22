import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TimelineSection from "./TimelineSection";
import styles from "./page.module.css";

const siteName = "Smoove Network";
const aboutDescription =
  "Learn about Smoove Network's story, leadership, and mission at the intersection of media, technology, and social impact.";

export const metadata: Metadata = {
  title: "About",
  description: aboutDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About | ${siteName}`,
    description: aboutDescription,
    url: "/about",
    type: "article",
    images: [
      {
        url: "/smoove_about_hero_v4.png",
        width: 1200,
        height: 780,
        alt: "Smoove Network team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${siteName}`,
    description: aboutDescription,
    images: ["/smoove_about_hero_v4.png"],
  },
};

const values = [
  {
    title: "Creativity",
    color: "#d5e3f8",
    icon: "01",
    text: "We think and build differently, approaching every idea with originality, strategy, and intention to create work that stands out and drives impact.",
  },
  {
    title: "Community",
    color: "#f1e0ac",
    icon: "02",
    text: "People first, always. We prioritize relationships, collaboration, and shared growth, building spaces where individuals feel valued and connected.",
  },
  {
    title: "Empowerment",
    color: "#d5e3f8",
    icon: "03",
    text: "Uplifting others is at our core. We create platforms, opportunities, and systems that help people grow in confidence, skill, and influence.",
  },
  {
    title: "Innovation",
    color: "#f1e0ac",
    icon: "04",
    text: "We embrace change and new ideas, constantly evolving our methods, tools, and thinking to stay ahead and deliver relevant solutions.",
  },
  {
    title: "Purpose",
    color: "#d5e3f8",
    icon: "05",
    text: "Every move has meaning. We build with intention, ensuring that our work aligns with our mission and creates lasting value.",
  },
];

const leaders = [
  {
    name: "Elorm Gabby",
    role: "Founder & CEO",
    photo: "/Elorm.jpeg",
  },
  {
    name: "Daniel Aduama",
    role: "COO/CTO",
    photo: "/daniel.jpeg",
  },
  {
    name: "Hameedatu Ofori",
    role: "Finance Officer",
    photo: "/Hameeda.jpeg",
  },
  {
    name: "Ella Gyimah",
    role: "Head of Content",
    photo: "/Ella.jpeg",
  },
  {
    name: "Jason Amedzah",
    role: "Head of Production",
    photo: "/kobby.jpeg",
  },
];

export default function AboutPage() {
  return (
    <div>
      <SiteHeader />
      <main className={`page-shell ${styles.main}`}>
        <Link href="/" className={styles.backButton}>
          <span className={styles.angledArrowLeft}>-&gt;</span> Back to home
        </Link>

        <Image
          src="/about-hero.png"
          alt="Smoove Network"
          className={styles.storyImage}
          width={1200}
          height={400}
          priority
        />

        <section className={styles.story}>
          <h1>About Smoove Network</h1>
          <h2>Building Brands, Shaping Culture, Driving Impact</h2>
          <p>
            Smoove Network is a multi-industry creative and technology ecosystem committed to
            building impactful brands, platforms, and communities. We operate at the intersection
            of media, marketing, production, technology, and youth development, creating systems
            that empower young people and businesses to grow with clarity and confidence.
          </p>
          <p>
            Driven by creativity, structure, and purpose, Smoove Network exists to shape culture,
            unlock opportunities, and deliver meaningful experiences across every industry we touch.
          </p>
        </section>

        <TimelineSection />

        <section>
          <h2 className={styles.sectionTitle}>Our Core Values</h2>
          <div className={styles.valueGrid}>
            {values.map((value, i) => (
              <article className={styles.valueCard} key={`${value.title}-${i}`}>
                <span style={{ backgroundColor: value.color }}>{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.leadership}>
          <h2 className={styles.sectionTitle}>Our Leadership</h2>
          <p>
            Our team brings together decades of experience in media, technology, marketing, and
            creative production. We&apos;re united by a passion for innovation and a commitment to
            excellence.
          </p>
          <div className={styles.leaderGrid}>
            {leaders.map((leader) => (
              <article key={leader.name} className={styles.leaderCard}>
                <Image src={leader.photo} alt={leader.name} width={720} height={840} />
                <div>
                  <h3>{leader.name}</h3>
                  <p>{leader.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
