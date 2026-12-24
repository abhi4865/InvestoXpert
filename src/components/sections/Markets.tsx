import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { markets } from "@/data/content";
import styles from "./Markets.module.css";

export function Markets() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">Explore Market</p>
            <h2 className="title">Fastest Growing Real Estate Markets in India</h2>
          </div>
          <p className={styles.note}>Explore high potential cities driving India’s real estate growth and investment returns.</p>
        </div>
        <ul className={styles.grid}>
          {markets.map(({ city, price }) => (
            <li key={city} className={styles.card}>
              <Image src={`/images/city-${city.toLowerCase()}.jpg`} alt={`${city} skyline`} width={284} height={161} />
              <div className={styles.body}>
                <h3>{city}</h3>
                <p>Avg Price <strong>₹ {price}/</strong> sq. ft.</p>
                <a href="#projects">Explore {city} <Icon name="arrowRight" /></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
