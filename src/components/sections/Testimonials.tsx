"use client";

import Image from "next/image";
import { useState } from "react";
import { stories } from "@/data/content";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(false);
  const story = stories[active];

  const select = (index: number) => {
    setActive(index);
    setRequested(false);
  };

  return (
    <section className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.kicker}>VIDEO TESTIMONIALS</p>
          <h2>Their Stories Say It Best</h2>
          <p className={styles.text}>Hear from the families and investors who trusted us with one of life&apos;s most important decisions.</p>
          <button type="button" className={styles.watch} onClick={() => select((active + 1) % stories.length)}>
            <span className={styles.play} /> Watch All Stories
          </button>
        </div>

        <div>
          <figure className={styles.feature}>
            <div className={styles.video}>
              <Image src={`/images/${story.image}.jpg`} alt={story.name} fill sizes="(max-width: 1199px) 100vw, 45vw" />
              <button type="button" className={styles.play} onClick={() => setRequested(true)} aria-label={`Play story of ${story.name}`} />
              {requested && <p className={styles.notice} role="status">Video coming soon</p>}
            </div>
            <figcaption>
              {story.quote && <blockquote>“{story.quote}”</blockquote>}
              <p><strong>— {story.name},</strong><em>{story.role}</em></p>
            </figcaption>
          </figure>
          <div className={styles.dots}>
            {stories.map((s, i) => (
              <button key={s.image} type="button" onClick={() => select(i)} aria-label={`Show story ${i + 1}`} aria-current={i === active} />
            ))}
          </div>
        </div>

        <ul className={styles.list}>
          {stories.map((s, i) =>
            i === active ? null : (
              <li key={s.image}>
                <button type="button" onClick={() => select(i)}>
                  <span className={styles.thumb}>
                    <Image src={`/images/${s.image}.jpg`} alt="" fill sizes="130px" />
                    <span className={styles.play} />
                  </span>
                  <span>
                    <strong>{s.name}</strong>
                    <span>InvestoXpert in <b>{s.city}</b></span>
                  </span>
                </button>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
