"use client";

import { motion } from "framer-motion";
import styles from "./page.module.css";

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
    text: "Launched EGTV on WhatsApp and built a 50,000+ strong community. Introduced Learn With Smoove to promote better communication among young people.",
    icon: "spark",
    side: "left",
    color: "#ff6f3d",
  },
  {
    year: "2023",
    text: "Rebranded as Smoove Network and launched Smoove247 as our media brand. Introduced Girl Talk Diaries, now a community of 5,000+ women.",
    icon: "stream",
    side: "right",
    color: "#8358ff",
  },
  {
    year: "2024",
    text: "Launched Smoove Digital, expanding into structured marketing and brand growth.",
    icon: "studio",
    side: "left",
    color: "#10b981",
  },
  {
    year: "2025",
    text: "Announced Tixby, our first tech product. Launched Smoove Studio and introduced Smoove Campus.",
    icon: "events",
    side: "right",
    color: "#3b82f6",
  },
  {
    year: "2026",
    text: "Opened our fully equipped media production studio, strengthening our creative and production capacity.",
    icon: "impact",
    side: "left",
    color: "#f59e0b",
  },
];

function TimelineIcon({ type }: { type: IconType }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (type === "spark") {
    return (
      <svg {...common}>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    );
  }

  if (type === "studio") {
    return (
      <svg {...common}>
        <rect x="2" y="7" width="14" height="10" rx="2" />
        <path d="M16 9l6-3v12l-6-3" />
      </svg>
    );
  }

  if (type === "stream") {
    return (
      <svg {...common}>
        <rect x="2" y="7" width="14" height="10" rx="2" />
        <circle cx="9" cy="12" r="2" />
        <path d="M16 10l5-2v8l-5-2" />
      </svg>
    );
  }

  if (type === "events") {
    return (
      <svg {...common}>
        <rect x="3" y="14" width="18" height="8" rx="2" />
        <rect x="7" y="8" width="10" height="6" />
        <path d="M12 2v6" />
        <path d="M10 2h4" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  );
}

export default function TimelineSection() {
  return (
    <section className={styles.journeySection}>
      <h2>Our Journey</h2>
      <div className={styles.timeline}>
        <div aria-hidden="true" className={styles.verticalLine} />
        {timeline.map((item, index) => (
          <div
            key={item.year}
            className={`${styles.timelineItem} ${
              item.side === "right" ? styles.timelineItemRight : styles.timelineItemLeft
            }`}
          >
            <motion.article
              initial={{ opacity: 0, x: item.side === "left" ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px", amount: 0.1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.2 }}
              className={`${styles.timelineCard} ${item.side === "right" ? styles.right : styles.left
                }`}
            >
              <h3 style={{ color: item.color }}>{item.year}</h3>
              <p>{item.text}</p>
            </motion.article>
            <span
              aria-hidden="true"
              className={styles.timelinePoint}
              style={{ backgroundColor: item.color }}
            >
              <TimelineIcon type={item.icon} />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
