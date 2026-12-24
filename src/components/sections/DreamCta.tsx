import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import styles from "./DreamCta.module.css";

export function DreamCta() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div>
          <h2>Your Dream Home Is Just One Connection Away</h2>
          <p>A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.</p>
          <a href="#contact" className={`button ${styles.button}`}>Connect With Us Now <Icon name="arrowRight" /></a>
        </div>
        <Image src="/images/family.png" alt="A family pointing towards their future home" width={556} height={380} />
      </div>
    </section>
  );
}
