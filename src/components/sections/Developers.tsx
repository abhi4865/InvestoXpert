import Image from "next/image";
import { developers } from "@/data/content";
import styles from "./Developers.module.css";

export function Developers() {
  return (
    <section className={styles.strip} aria-labelledby="developers-title">
      <div className={styles.inner}>
        <h2 id="developers-title">OUR TRUSTED <br />DEVELOPERS</h2>
        <ul>
          {developers.map((d) => (
            <li key={d.logo}>
              <Image src={`/images/dev-${d.logo}.png`} alt={d.name} width={d.width} height={d.height} style={{ width: `${d.width / 16}rem`, height: "auto" }} />
            </li>
          ))}
        </ul>
        <a href="#projects" className={styles.more}>&amp; 50+ More</a>
      </div>
    </section>
  );
}
