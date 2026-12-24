import { ArticleCard } from "@/components/ui/ArticleCard";
import { Carousel } from "@/components/ui/Carousel";
import { insights } from "@/data/content";
import styles from "./Insights.module.css";

export function Insights() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">MARKET INTELLIGENCE</p>
        <h2 className="title">Insights That Move Markets</h2>
        <p className="lead">Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate.</p>
        <div className={styles.wrap}>
          <Carousel label="market insights" trackClassName={styles.track}>
            {insights.map((article) => (
              <li key={article.title}><ArticleCard article={article} /></li>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
