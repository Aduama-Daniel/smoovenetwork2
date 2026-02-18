import Image from "next/image";
import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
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
        url: "/heroimage-v2.png",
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
    images: ["/heroimage-v2.png"],
  },
};

type IconType = "spark" | "studio" | "stream" | "events" | "impact";

const timeline: Array<{
  year: string;
  text: string;
  icon: IconType;
  side: "left" | "right";
  color: string;
}> = [
  {
    year: "2020 - 2022",
    text: "Smoove Network was founded with a mission to bridge creativity and technology. Started with our first subsidiary, Smoove Digital.",
    icon: "spark",
    side: "left",
    color: "#ff6f3d",
  },
  {
    year: "2023",
    text: "Launched Smoove Studio, our professional content creation and production facility, expanding our service offerings.",
    icon: "studio",
    side: "right",
    color: "#795cf2",
  },
  {
    year: "2024",
    text: "Introduced Smoove247, our live streaming platform, connecting creators with global audiences around the clock.",
    icon: "stream",
    side: "left",
    color: "#14b98d",
  },
  {
    year: "2025",
    text: "Launched Smoove Events, bringing our expertise to live event production and experiential marketing.",
    icon: "events",
    side: "right",
    color: "#3c83ff",
  },
  {
    year: "2026",
    text: "Launched impact initiatives and continued expanding our network, serving clients globally while giving back to communities.",
    icon: "impact",
    side: "left",
    color: "#f1a111",
  },
];

function TimelineIcon({ type }: { type: IconType }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (type === "spark") {
    return (
      <svg {...common}>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.2 6.2l2.9 2.9M14.9 14.9l2.9 2.9M17.8 6.2l-2.9 2.9M9.1 14.9l-2.9 2.9" />
      </svg>
    );
  }

  if (type === "studio") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M9 5v14M4 10h16" />
      </svg>
    );
  }

  if (type === "stream") {
    return (
      <svg {...common}>
        <circle cx="7.5" cy="12" r="2" />
        <path d="M12.5 9.5a3.5 3.5 0 0 1 0 5M15.5 7a7 7 0 0 1 0 10M18.5 4.5a10.5 10.5 0 0 1 0 15" />
      </svg>
    );
  }

  if (type === "events") {
    return (
      <svg {...common}>
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <path d="M8 4v4M16 4v4M4 11h16" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 4a8 8 0 1 0 8 8h-4l2.6-2.6L21 12h-3a6 6 0 1 1-1.8-4.2" />
    </svg>
  );
}

const values = [
  { title: "Innovation", color: "#c8dcfb", icon: "01" },
  { title: "Collaboration", color: "#f1e0ac", icon: "02" },
  { title: "Excellence", color: "#d5e3f8", icon: "03" },
  { title: "Impact", color: "#c8dcfb", icon: "04" },
  { title: "Integrity", color: "#d5e3f8", icon: "05" },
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
        <section className={styles.story}>
          <h1>Our Story</h1>
          <p>
            Smoove Network was born from a simple yet powerful idea: creativity and technology
            should work hand in hand to create meaningful connections. Founded in 2019 by a group
            of passionate creators and tech enthusiasts, we set out to build a company that bridges
            the gap between traditional media and the digital future.
          </p>
          <p>
            What started as a small digital marketing agency has grown into a comprehensive network
            of companies, each specializing in different aspects of the media and tech landscape.
            From content creation to live streaming, from event production to digital strategy,
            we&apos;ve built a portfolio of services that serve the evolving needs of modern brands
            and creators.
          </p>
          <p>
            Today, Smoove Network works with leading brands, emerging creators, and innovative
            organizations across multiple industries. Our mission remains the same: to connect
            creativity with technology in ways that create lasting impact.
          </p>
        </section>

        <section className={styles.journeySection}>
          <h2>Our Journey</h2>
          <div className={styles.timeline}>
            <div className={styles.verticalLine} />
            {timeline.map((item) => (
              <div key={item.year} className={styles.timelineItem}>
                <article
                  className={`${styles.timelineCard} ${
                    item.side === "right" ? styles.right : styles.left
                  }`}
                >
                  <h3 style={{ color: item.color }}>{item.year}</h3>
                  <p>{item.text}</p>
                </article>
                <span style={{ backgroundColor: item.color }} className={styles.point}>
                  <TimelineIcon type={item.icon} />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Our Core Values</h2>
          <div className={styles.valueGrid}>
            {values.map((value, i) => (
              <article className={styles.valueCard} key={`${value.title}-${i}`}>
                <span style={{ backgroundColor: value.color }}>{value.icon}</span>
                <h3>{value.title}</h3>
                <p>
                  We constantly push boundaries, embracing new technologies and creative approaches
                  to solve problems and create opportunities.
                </p>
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
