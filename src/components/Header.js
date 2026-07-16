"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2 } from "lucide-react";
import styles from "@/styles/Portfolio.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <span>
          <Code2 size={20} aria-hidden="true" />
        </span>
        Ahmed.dev
      </Link>
      <nav className={styles.nav} aria-label="Main navigation">
        {navItems.map((item) => (
          <Link
            className={pathname === item.href ? styles.activeNavLink : undefined}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
