import Image from "next/image";
import Link from "next/link";
import { SearchPanel } from "./SearchPanel";
import styles from "./Hero.module.css";

export function Hero({ query }: { query: string }) {
  return (
    <section className={styles.hero}>
      <div className={styles.media}>
        <Image src="/images/hero.png" alt="A happy family sitting together in their living room" fill priority sizes="100vw" />
      </div>

      <header className={styles.header}>
        <Link href="/" aria-label="InvestoXpert home">
          <Image className={styles.logo} src="/images/logo.png" alt="InvestoXpert – Redefining Realty" width={192} height={84} priority />
        </Link>
        <a className={styles.contact} href="#contact">Contact Us</a>
      </header>

      <div className={`container ${styles.content}`}>
        <p className={styles.kicker}>TRUSTED BY 10,000+ PROPERTY BUYERS</p>
        <h1>
          <span className={styles.country}>India’s</span>
          <span className={styles.partner}><em>#1</em> Real Estate Partner</span>
        </h1>
        <p className={styles.intro}>
          We don&apos;t just help you find a property. From identifying high-potential opportunities to
          supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest
          with confidence all across India.
        </p>
      </div>

      <div className={`container ${styles.search}`}>
        <SearchPanel defaultQuery={query} />
      </div>
    </section>
  );
}
