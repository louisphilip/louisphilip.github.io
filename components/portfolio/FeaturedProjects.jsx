import Link from "next/link";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { featuredProjects } from "@/data/featuredProjects";
import styles from "./FeaturedProjects.module.scss";

export default function FeaturedProjects() {
    return (
        <section className={styles.section} aria-labelledby="featured-work-heading">
            <div className={styles.sectionHeader}>
                <h2 id="featured-work-heading" className={styles.sectionTitle}>
                    Featured Work &amp; Labs
                </h2>
                <p className={styles.sectionSubtitle}>
                    Interactive tools, cloud study platforms, and open-source projects I&apos;ve built.
                </p>
            </div>

            <div className={styles.grid}>
                {featuredProjects.map((project) => {
                    const cardInner = (
                        <>
                            <div className={styles.top}>
                                <span className={styles.badge}>{project.badge}</span>
                                <span className={styles.linkIcon} aria-hidden="true">
                                    {project.external ? <FiExternalLink /> : <FiArrowRight />}
                                </span>
                            </div>
                            <h3 className={styles.title}>{project.title}</h3>
                            <p className={styles.description}>{project.description}</p>
                            <ul className={styles.tags} aria-label="Technologies">
                                {project.tags.map((tag) => (
                                    <li key={tag} className={styles.tag}>
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                            <span className={styles.cta}>
                                {project.cta}
                                {project.external ? (
                                    <FiExternalLink aria-hidden="true" />
                                ) : (
                                    <FiArrowRight aria-hidden="true" />
                                )}
                            </span>
                        </>
                    );

                    return project.external ? (
                        <a
                            key={project.id}
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.card}
                        >
                            {cardInner}
                        </a>
                    ) : (
                        <Link key={project.id} href={project.href} className={styles.card}>
                            {cardInner}
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
