import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Sparkles } from "lucide-react";
import { projects, services, skillHighlights } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import styles from "@/styles/Portfolio.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <Sparkles size={16} aria-hidden="true" />
            Next.js portfolio checkpoint
          </p>
          <h1>
            Ahmed builds <span>digital products</span> with a cinematic edge.
          </h1>
          <p className={styles.heroText}>
            A professional portfolio website made with Next.js, page-based
            routing, reusable components, custom styling, optimized images, and
            a deploy-ready structure.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="/projects">
              View projects <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryButton} href="/contact">
              Contact me
            </Link>
          </div>
          <div className={styles.techRail} aria-label="Featured technologies">
            <span>React</span>
            <span>Next.js</span>
            <span>CSS Modules</span>
            <span>UI Design</span>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <Image
            src="/portfolio-command-center.png"
            alt="A premium futuristic portfolio dashboard on a developer workstation"
            width={1400}
            height={933}
            priority
            sizes="(max-width: 900px) 100vw, 52vw"
            className={styles.heroImage}
          />
          <div className={styles.availability}>
            <BadgeCheck size={18} aria-hidden="true" />
            Available for ambitious web projects
          </div>
          <div className={styles.orbitBadge}>SSR</div>
          <div className={styles.orbitBadge}>UI</div>
        </div>
      </section>

      <section className={styles.skillHighlightGrid} aria-label="Skill highlights">
        {skillHighlights.map((item) => (
          <div className={styles.skillHighlightCard} key={item.title}>
            <item.icon size={24} aria-hidden="true" />
            <strong>{item.title}</strong>
            <span>{item.subtitle}</span>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.eyebrow}>Signature work</p>
          <h2>
            Selected projects with <span>sharp execution.</span>
          </h2>
        </div>
        <div className={styles.projectGrid}>
          {projects.slice(0, 3).map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.eyebrow}>What I do</p>
          <h2>
            Clean strategy, beautiful interfaces, <span>fast builds.</span>
          </h2>
        </div>
        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.title}>
              <service.icon size={24} aria-hidden="true" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
