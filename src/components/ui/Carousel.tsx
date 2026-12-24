"use client";

import { useRef, type ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Carousel.module.css";

type CarouselProps = {
  label: string;
  children: ReactNode;
  trackClassName?: string;
  showPrevious?: boolean;
};

/** Scroll-snap carousel. Slides arrive as children, so they stay Server Components. */
export function Carousel({ label, children, trackClassName = "", showPrevious = true }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const max = track.scrollWidth - track.clientWidth;
    const atEnd = direction === 1 && track.scrollLeft >= max - 2;
    const atStart = direction === -1 && track.scrollLeft <= 2;

    if (atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (atStart) track.scrollTo({ left: max, behavior: "smooth" });
    else track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={styles.root}>
      {showPrevious && (
        <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => move(-1)} aria-label={`Previous ${label}`}>
          <Icon name="arrowLeft" />
        </button>
      )}
      <ul ref={trackRef} className={`${styles.track} ${trackClassName}`} aria-label={label}>
        {children}
      </ul>
      <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => move(1)} aria-label={`Next ${label}`}>
        <Icon name="arrowRight" />
      </button>
    </div>
  );
}
