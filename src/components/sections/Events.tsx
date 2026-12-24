import Image from "next/image";
import { Carousel } from "@/components/ui/Carousel";
import { Icon } from "@/components/ui/Icon";
import { events } from "@/data/content";
import styles from "./Events.module.css";

export function Events() {
  return (
    <section className={styles.section}>
      <div className={styles.layout}>
        <div>
          <p className="eyebrow">PAST EVENTS</p>
          <h2 className="title">Meet, Learn &amp; Grow Together</h2>
          <p className="lead">We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.</p>
          <a href="#" className={`button ${styles.all}`}>View All Events <Icon name="arrowRight" /></a>
        </div>
        <div className={styles.slider}>
          <Carousel label="past events" showPrevious={false}>
            {events.map((e) => (
              <li key={e.image} className={styles.card} style={{ flexGrow: e.width }}>
                <Image src={`/images/${e.image}.jpg`} alt={`${e.name}, ${e.city}`} fill sizes="(max-width: 767px) 80vw, 25vw" />
                <div className={styles.caption}>
                  <h3>{e.name}</h3>
                  <p>{e.city}</p>
                  <p><Icon name="users" /> {e.attendees} Attendees</p>
                </div>
              </li>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
