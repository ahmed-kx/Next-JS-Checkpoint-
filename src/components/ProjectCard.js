import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "@/styles/Portfolio.module.css";

export function ProjectCard({ project }) {
  return (
    <article className={styles.projectCard}>
      <div className={styles.projectImageWrap}>
        <Image
          src={project.image}
          alt={project.alt}
          width={900}
          height={620}
          sizes="(max-width: 760px) 100vw, 33vw"
          className={styles.projectImage}
        />
      </div>
      <div className={styles.projectBody}>
        <div>
          <span>{project.category}</span>
          <h3>{project.title}</h3>
        </div>
        <p>{project.description}</p>
        <div className={styles.projectFooter}>
          <div className={styles.stackBadges}>
            {project.stack.map((item) => (
              <small key={item}>{item}</small>
            ))}
          </div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}
