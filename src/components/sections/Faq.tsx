import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { contact, faqs } from "@/data/content";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section className={styles.section}>
      <div className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.kicker}>FREQUENTLY ASKED QUESTIONS</p>
          <h2>Every Great Investment Starts With <span>A Conversation</span></h2>
          <p className={styles.text}>Whether you&apos;re buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.</p>
          <div className={styles.actions}>
            <a className="button" href="#contact"><Icon name="calendar" /> SCHEDULE A FREE CONSULTATION <Icon name="arrowRight" /></a>
            <a className={`button ${styles.secondary}`} href={contact.phoneHref}><Icon name="phone" /> TALK TO AN INVESTMENT ADVISOR</a>
          </div>
        </div>
        <div className={styles.photo}>
          <Image src="/images/faq.jpg" alt="Advisors in discussion with clients" fill sizes="(max-width: 1199px) 100vw, 45vw" />
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.help}>
          <span className={styles.mark} aria-hidden="true">?</span>
          <div>
            <h3>Still have questions?</h3>
            <p>Explore Answers To Some Of The Most Common Queries From Investors Like You.</p>
            <a href="#">VIEW ALL FAQs <Icon name="arrowRight" /></a>
          </div>
        </div>
        {/* Native <details>: accessible accordion with no client-side JavaScript. */}
        <div className={styles.list}>
          {faqs.map((question) => (
            <details key={question} name="faq">
              <summary>{question}</summary>
              <p>Answer to be provided by InvestoXpert. Meanwhile, write to {contact.email}.</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
