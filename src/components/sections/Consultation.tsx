import Image from "next/image";
import styles from "./Consultation.module.css";

export function Consultation() {
  return (
    <section className={styles.section}>
      <Image className={styles.background} src="/images/consultation.jpg" alt="" fill sizes="100vw" />
      <div className={styles.content}>
        <p className={styles.kicker}>YOUR JOURNEY STARTS HERE</p>
        <h2>Schedule a Free Consultation</h2>
        <p className={styles.text}>A home is more than just a place, it’s where your story begins. We’re here to listen, guide, and make your dream home a reality, step by step.</p>
        <a href="#contact" className={`button ${styles.button}`}>Contact Us</a>
      </div>
    </section>
  );
}
