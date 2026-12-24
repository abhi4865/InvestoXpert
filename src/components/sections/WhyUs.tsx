import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { reasons } from "@/data/content";
import styles from "./WhyUs.module.css";

export function WhyUs() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div>
          <p className={styles.eyebrow}>WHY INVESTOXPERT</p>
          <h2 className="title">Why Thousands Trust InvestoXpert</h2>
          <p className={styles.text}>Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence.</p>
          <a href="#" className={styles.more}>Know more about us <Icon name="arrowRight" /></a>
        </div>
        <ul className={styles.grid}>
          {reasons.map((r) => (
            <li key={r.icon} className={styles.card}>
              <Image src={`/images/why-${r.icon}.png`} alt="" width={65} height={65} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
