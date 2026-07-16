import { projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import styles from "@/styles/Portfolio.module.css";

export const metadata = {
  title: "Projects | Ahmed Portfolio",
  description: "Selected portfolio projects built with a Next.js structure.",
};

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.subHero}>
        <p className={styles.eyebrow}>Projects</p>
        <h1>
          Case studies that show <span>design, code, and product taste.</span>
        </h1>
        <p>
          Each project highlights a different part of the front-end workflow:
          layout systems, responsive interfaces, component thinking, and clear
          user journeys.
        </p>
      </section>

      <section className={styles.projectGridLarge}>
        {projects.map((project) => (
          <ProjectCard project={project} key={project.title} />
        ))}
      </section>
    </main>
  );
}
