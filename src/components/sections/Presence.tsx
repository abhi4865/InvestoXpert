import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/Icon";
import { contact, offices } from "@/data/content";
import styles from "./Presence.module.css";

const stats: { icon: IconName; value?: string; title: string; text: string }[] = [
  { icon: "building", value: "8", title: "Experience Centres", text: "Across India's key markets" },
  { icon: "users", value: "200+", title: "Investment Advisors", text: "Certified real estate experts" },
  { icon: "handshake", value: "5,000+", title: "Client Meetings", text: "Successful consultations" },
  { icon: "pin", title: "Pan India Presence", text: "Strong footprint. Local expertise. National reach." },
];

const mapsUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export function Presence() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">OUR PRESENCE</p>
            <h2 className="title">Across Cities. United by Expertise.</h2>
          </div>
          <p>Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.</p>
        </div>

        <ul className={styles.grid}>
          {offices.map((office) => (
            <li key={office.id} className={styles.card}>
              <div className={styles.media}>
                <Image src={`/images/office-${office.id}.jpg`} alt={office.city} width={356} height={208} />
                <span>{office.label}</span>
              </div>
              <div className={styles.body}>
                <h3>{office.city}</h3>
                <address>
                  <p><Icon name="pin" />{office.address}</p>
                  <p><Icon name="clock" />{contact.hours}</p>
                  <a href={contact.phoneHref}><Icon name="phone" />{contact.phone}</a>
                  <a href={`mailto:${contact.email}`}><Icon name="mail" />{contact.email}</a>
                </address>
                <div className={styles.actions}>
                  <a className={styles.maps} href={mapsUrl(office.address)} target="_blank" rel="noopener noreferrer">View On Maps <Icon name="pin" /></a>
                  <a className={`button ${styles.book}`} href={`mailto:${contact.email}?subject=${encodeURIComponent(`Appointment: ${office.city}`)}`}>Book Appointment</a>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <ul className={styles.stats}>
          {stats.map((s) => (
            <li key={s.title}>
              <Icon name={s.icon} size="4rem" />
              <div>
                {s.value && <p className={styles.value}>{s.value}</p>}
                <p className={styles.statTitle}>{s.title}</p>
                <p className={styles.statText}>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
