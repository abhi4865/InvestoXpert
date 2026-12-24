import Image from "next/image";
import { values } from "@/data/content";
import styles from "./Values.module.css";

export function Values() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <h2>What We Stand For</h2>
            <p>Guiding every interaction, every relationship, every outcome.</p>
          </div>
          <Image src="/images/team.jpg" alt="The InvestoXpert team" width={812} height={411} />
        </div>
        <ul className={styles.card}>
          {values.map((v) => (
            <li key={v.icon}>
              <Image src={`/images/value-${v.icon}.png`} alt="" width={80} height={80} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
