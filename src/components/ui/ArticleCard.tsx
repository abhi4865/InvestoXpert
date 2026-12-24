import Image from "next/image";
import type { Article } from "@/data/content";
import styles from "./ArticleCard.module.css";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className={styles.card}>
      <Image className={styles.image} src={`/images/${article.image}.jpg`} alt={article.title} width={322} height={235} />
      <div className={styles.body}>
        <span className={styles.badge}>{article.badge}</span>
        <h3 className={styles.title}>{article.title}</h3>
        <p className={styles.text}>{article.text}</p>
        <div className={styles.footer}>
          <a href="#" className={styles.more} aria-label={`Read more: ${article.title}`}>Read more...</a>
          {article.sourceLogo ? (
            // Tiny pre-sized logo, so next/image optimisation is unnecessary.
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.logo} src={`/images/${article.sourceLogo}.png`} alt={article.source} />
          ) : (
            <span className={styles.source}>{article.source}</span>
          )}
        </div>
      </div>
    </article>
  );
}
