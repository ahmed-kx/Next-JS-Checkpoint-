import { GitBranch, Mail, Network } from "lucide-react";
import styles from "@/styles/Portfolio.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Designed and built with Next.js for the bootcamp checkpoint.</p>
      <div className={styles.footerLinks}>
        <a href="mailto:ahmedzemmouche@gmail.com" aria-label="Email">
          <Mail size={18} />
        </a>
        <a href="https://github.com/ahmed-kx/" aria-label="GitHub">
          <GitBranch size={18} />
        </a>
        <a href="https://linkedin.com/" aria-label="LinkedIn">
          <Network size={18} />
        </a>
      </div>
    </footer>
  );
}
