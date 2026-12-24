import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/data/content";
import { filters, type Search } from "@/lib/projects";
import styles from "./FeaturedProjects.module.css";

function filterHref({ query, type }: Search, filter: string) {
  return {
    pathname: "/",
    query: { filter, ...(query && { q: query }), ...(type && { type }) },
    hash: "projects",
  };
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image src={`/images/project-${project.id}.jpg`} alt={project.name} width={336} height={165} />
        <span className={styles.tag}>{project.tag}</span>
        <Image className={styles.builder} src={`/images/builder-${project.id}.png`} alt={project.builder} width={62} height={30} />
      </div>
      <div className={styles.body}>
        <h3>{project.name}</h3>
        <p className={styles.location}>{project.location}</p>
        <p className={styles.price}>{project.price} <span>Onwards</span></p>
        <p className={styles.meta}>{project.config}</p>
        <div className={styles.row}>
          <p className={styles.meta}>Possession: {project.possession}</p>
          <span className={styles.score}>Increment Score : {project.score}/10</span>
        </div>
        <a href="#contact" className={styles.details} aria-label={`View details of ${project.name}`}>
          View Details <Icon name="arrowRight" />
        </a>
      </div>
    </article>
  );
}

export function FeaturedProjects({ projects, search }: { projects: Project[]; search: Search }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">Featured Projects</p>
            <h2 className={styles.heading}>Featured Project in Gurgaon <span aria-hidden="true" /></h2>
            <p className={styles.subheading}>Curated opportunities matching your search.</p>
          </div>
          <nav className={styles.filters} aria-label="Filter projects">
            {filters.map((f) => (
              <Link key={f.id} href={filterHref(search, f.id)} scroll={false} aria-current={search.filter === f.id ? "true" : undefined}>
                {f.label}
              </Link>
            ))}
            <Link href="/#projects" className={styles.all}>View All Projects <Icon name="arrowRight" /></Link>
          </nav>
        </div>

        {projects.length > 0 ? (
          <ul className={styles.grid}>
            {projects.map((p) => (
              <li key={p.id}><ProjectCard project={p} /></li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty} role="status">No projects match this search. <Link href="/#projects">Clear filters</Link></p>
        )}
      </div>
    </section>
  );
}
