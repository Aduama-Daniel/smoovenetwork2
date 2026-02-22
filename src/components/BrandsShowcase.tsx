"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./BrandsShowcase.module.css";

const brands = [
  {
    name: "Smoove247",
    tagline: "A New Media & Content Hub",
    color: "#FD8A39",
    logo: null,
    href: "https://smoove247.com",
  },
  {
    name: "Smoove Digital",
    tagline: "Digital Strategy & Growth Marketing",
    color: "#BFD98B",
    logo: "/smoove-digital.png",
    href: "https://smoovedigital.com",
  },
  {
    name: "Tixby",
    tagline: "Smart Ticketing & Event Experiences",
    color: "#4F48D8",
    logo: "/tixby-logo-v2.png",
    href: "https://tixby.app",
  },
  {
    name: "Smoove Studio",
    tagline: "Content Creation & Production Facility",
    color: "#2F2E2E",
    logo: "/smoove-studio.png",
    href: "https://smoovestudio.com",
  },
];

export default function BrandsShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeBrand = brands[active];

  const getDistance = (index: number) => {
    return Math.abs(index - active);
  };

  const getWeight = (distance: number) => {
    if (distance === 0) return 10;
    if (distance === 1) return 2.1;
    if (distance === 2) return 1.45;
    return 0.85;
  };

  useEffect(() => {
    if (paused) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % brands.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, [paused]);

  return (
    <>
      <div
        className={styles.wrapper}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {brands.map((brand, index) => {
          const isActive = index === active;
          const distance = getDistance(index);
          const weight = getWeight(distance);

          return (
            <a
              key={brand.name}
              className={`${styles.panel} ${isActive ? styles.active : ""} ${
                distance === 1 ? styles.near : ""
              } ${distance > 1 ? styles.far : ""}`}
              style={{ backgroundColor: brand.color, flexGrow: weight }}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${brand.name}`}
            >
              <div className={styles.inner}>
                {brand.logo ? (
                  <div className={styles.logoWrap}>
                    <Image src={brand.logo} alt={brand.name} width={480} height={130} unoptimized />
                  </div>
                ) : (
                  <h3>{brand.name.toLowerCase()}</h3>
                )}
                <p>
                  {brand.tagline} <span className={styles.angledArrow}>-&gt;</span>
                </p>
              </div>
            </a>
          );
        })}
      </div>

      <div
        className={styles.mobileWrapper}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div className={styles.mobileCard} style={{ backgroundColor: activeBrand.color }}>
          <div className={styles.mobileTabs}>
            {brands
              .map((brand, index) => ({ brand, index }))
              .filter((item) => item.index !== active)
              .map((item) => (
                <button
                  key={item.brand.name}
                  type="button"
                  className={styles.mobileTab}
                  style={{ backgroundColor: item.brand.color }}
                  onClick={() => setActive(item.index)}
                  aria-label={`Select ${item.brand.name}`}
                />
              ))}
          </div>

          <a
            className={styles.mobileContent}
            href={activeBrand.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${activeBrand.name}`}
          >
            {activeBrand.logo ? (
              <div className={styles.mobileLogoWrap}>
                <Image
                  src={activeBrand.logo}
                  alt={activeBrand.name}
                  width={480}
                  height={140}
                  unoptimized
                />
              </div>
            ) : (
              <h3>{activeBrand.name.toLowerCase()}</h3>
            )}
            <p>{activeBrand.tagline}</p>
          </a>
        </div>
      </div>
    </>
  );
}
