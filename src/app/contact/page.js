import { GitBranch, Mail, MapPin, Network, Phone } from "lucide-react";
import { contactLinks } from "@/data/portfolio";
import styles from "@/styles/Portfolio.module.css";

export const metadata = {
  title: "Contact | Ahmed Portfolio",
  description: "Contact page for the Next.js portfolio checkpoint.",
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.contactHero}>
        <div>
          <p className={styles.eyebrow}>Contact</p>
          <h1>
            Let us build something <span>crisp, fast, and memorable.</span>
          </h1>
          <p>
            Reach out for internships, junior front-end opportunities, bootcamp
            feedback, or a serious collaboration.
          </p>
        </div>

        <div className={styles.contactCard}>
          <a href="mailto:ahmedzemmouche@gmail.com">
            <Mail size={20} aria-hidden="true" />
            ahmedzemmouche@gmail.com
          </a>
          <a href="tel:+213554595785">
            <Phone size={20} aria-hidden="true" />
            +213 554595785
          </a>
          <span>
            <MapPin size={20} aria-hidden="true" />
            Algiers, Algeria
          </span>
        </div>
      </section>

      <section className={styles.contactGrid}>
        {contactLinks.map((link) => {
          const icons = { GitHub: GitBranch, LinkedIn: Network, Email: Mail };
          const Icon = icons[link.label] || Mail;
          return (
            <a className={styles.contactTile} href={link.href} key={link.label}>
              <Icon size={24} aria-hidden="true" />
              <span>{link.label}</span>
              <strong>{link.value}</strong>
            </a>
          );
        })}
      </section>
    </main>
  );
}
