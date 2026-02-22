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
      text: "Smoove Network was founded with a mission to bridge creativity and technology. Started with our first subsidiary; Smoove Digital.",
      icon: "spark",
      side: "left",
      color: "#ff6f3d",
    },
    {
      year: "2023",
      text: "Launched Smoove Studio, our professional content creation and production facility, expanding our service offerings.",
      icon: "studio",
      side: "right",
      color: "#8358ff",
    },
    {
      year: "2024",
      text: "Introduced Smoove247, our live streaming platform, connecting creators with global audiences around the clock.",
      icon: "stream",
      side: "left",
      color: "#10b981",
    },
    {
      year: "2025",
      text: "Launched Smoove Events, bringing our expertise to live event production and experiential marketing.",
      icon: "events",
      side: "right",
      color: "#3b82f6",
    },
    {
      year: "2026",
      text: "Launched impact initiatives and continued expanding our network, serving clients globally while giving back to communities.",
      icon: "impact",
      side: "left",
      color: "#f59e0b",
    },
  ];

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.5 },
      opacity: { duration: 0.1 }
    }
  }
};

function TimelineIcon({ type }: { type: IconType }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  const motionProps = {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.6 },
  };

  if (type === "spark") {
    return (
      <motion.svg {...common} {...motionProps}>
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
        />
      </motion.svg>
    );
  }

  if (type === "studio") {
    return (
      <motion.svg {...common} {...motionProps}>
        <motion.rect
          variants={draw}
          vectorEffect="non-scaling-stroke"
          x="2"
          y="7"
          width="14"
          height="10"
          rx="2"
        />
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M16 9l6-3v12l-6-3"
        />
      </motion.svg>
    );
  }

  if (type === "stream") {
    return (
      <motion.svg {...common} {...motionProps}>
        <motion.rect
          variants={draw}
          vectorEffect="non-scaling-stroke"
          x="2"
          y="7"
          width="14"
          height="10"
          rx="2"
        />
        <motion.circle
          variants={draw}
          vectorEffect="non-scaling-stroke"
          cx="9"
          cy="12"
          r="2"
        />
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M16 10l5-2v8l-5-2"
        />
      </motion.svg>
    );
  }

  if (type === "events") {
    return (
      <motion.svg {...common} {...motionProps}>
        <motion.rect
          variants={draw}
          vectorEffect="non-scaling-stroke"
          x="3"
          y="14"
          width="18"
          height="8"
          rx="2"
        />
        <motion.rect
          variants={draw}
          vectorEffect="non-scaling-stroke"
          x="7"
          y="8"
          width="10"
          height="6"
        />
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M12 2v6"
        />
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M10 2h4"
        />
      </motion.svg>
    );
  }

  if (type === "impact") {
    return (
      <motion.svg {...common} {...motionProps}>
        <motion.circle
          variants={draw}
          vectorEffect="non-scaling-stroke"
          cx="12"
          cy="12"
          r="10"
        />
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        />
        <motion.path
          variants={draw}
          vectorEffect="non-scaling-stroke"
          d="M2 12h20"
        />
      </motion.svg>
    );
  }

  return (
    <motion.svg {...common} {...motionProps}>
      <motion.path
        variants={draw}
        vectorEffect="non-scaling-stroke"
        d="M12 4a8 8 0 1 0 8 8h-4l2.6-2.6L21 12h-3a6 6 0 1 1-1.8-4.2"
      />
    </motion.svg>
  );
}

export default function TimelineSection() {
  return (
    <section className={styles.journeySection}>
      <h2 style={{ textAlign: "center", marginBottom: "3rem" }}>Our Journey</h2>
      <div className={styles.timeline}>
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className={styles.verticalLineAnimated}
        />
        {timeline.map((item, index) => (
          <div
            key={item.year}
            className={styles.timelineItem}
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

            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px", amount: 0.1 }}
              transition={{ type: "spring", duration: 0.6, bounce: 0.4, delay: index * 0.2 + 0.3 }}
              style={{ backgroundColor: item.color, x: "-50%", y: "-50%" }}
              className={styles.pointAnimated}
            >
              <TimelineIcon type={item.icon} />
            </motion.span>
          </div>
        ))}
      </div>
    </section>
  );
}
