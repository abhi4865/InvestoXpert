import Image from "next/image";
import { contact } from "@/data/content";
import styles from "./Footer.module.css";

const quickLinks = ["Home", "Careers", "About Us", "Contact Us"];
const resources = ["Privacy Policy", "Blog"];

function LinkColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map((label) => (
          <li key={label}><a href={label === "Home" ? "/" : "#"}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <Image className={styles.logo} src="/images/logo.png" alt="InvestoXpert – Redefining Realty" width={192} height={84} />
          <p>InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.</p>
        </div>
        <div>
          <h2>Contact Us</h2>
          <ul>
            <li>C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)</li>
            <li><a href={contact.phoneHref}>CALL US: 9880083870</a></li>
            <li><a href={`mailto:${contact.email}`}>MAIL US: {contact.email}</a></li>
          </ul>
        </div>
        <LinkColumn title="Quick Links" links={quickLinks} />
        <LinkColumn title="Resources" links={resources} />
      </div>
    </footer>
  );
}
