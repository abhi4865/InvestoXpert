import { ArticleCard } from "@/components/ui/ArticleCard";
import { awards } from "@/data/content";
import styles from "./Awards.module.css";

export function Awards() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <p className="eyebrow">AWARD &amp; RECOGNITION</p>
        <h2 className={`title ${styles.title}`}>A Decade of Trust. A Legacy of Excellence.</h2>
        <p className="lead">Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards.</p>
        <ul className={styles.grid}>
          {awards.map((article) => (
            <li key={article.title}><ArticleCard article={article} /></li>
          ))}
        </ul>
        <a href="#" className={`button ${styles.all}`}>Click here To View All</a>
      </div>
    </section>
  );
}
