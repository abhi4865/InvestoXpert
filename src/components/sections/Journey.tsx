import Image from "next/image";
import { steps } from "@/data/content";
import styles from "./Journey.module.css";

export function Journey() {
  return (
    <section>
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.bannerText}>
            <p className={styles.bannerKicker}>OUR INVESTMENT JOURNEY</p>
            <h2>Buy Your Dream Home with Confidence</h2>
            <p>Finding the right home doesn&apos;t have to be complicated. Our team guides you from property search to home ownership.</p>
          </div>
          <Image src="/images/invest.jpg" alt="Advisor discussing a property model with a couple" width={762} height={459} />
        </div>

        <div className={styles.commitment}>
          <h2>OUR COMMITMENT. YOUR GROWTH.</h2>
          <p>Our experts guide you through every stage with clear advice, honest support, and complete transparency.</p>
        </div>

        <ol className={styles.timeline}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <div className={styles.info}>
                <Image className={styles.icon} src={`/images/step-icon-${i + 1}.png`} alt="" width={160} height={160} />
                <span className={styles.number}>0{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <h4>{step.subtitle}</h4>
                  <p>{step.text}</p>
                </div>
              </div>
              <Image className={styles.photo} src={`/images/step-${i + 1}.jpg`} alt="" width={590} height={290} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
