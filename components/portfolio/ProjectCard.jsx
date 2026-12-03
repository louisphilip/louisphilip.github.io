"use client";

import { motion } from "framer-motion";
import { FiGithub, FiStar, FiGitBranch, FiExternalLink } from "react-icons/fi";
import { safeExternalUrl } from "@/lib/url";
import styles from "./Portfolio.module.scss";

export default function ProjectCard({ project }) {
    const safeHomepage = safeExternalUrl(project.homepage);
    const safeRepoUrl = safeExternalUrl(project.url);

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -5 }}
        >
            <div className={styles.cardHeader}>
                <div className={styles.folderIcon} aria-hidden="true">
                    <FiGithub />
                </div>
                <div className={styles.links}>
                    {safeHomepage && (
                        <a
                            href={safeHomepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.linkIcon}
                            aria-label={`${project.title} homepage`}
                        >
                            <FiExternalLink aria-hidden="true" />
                        </a>
                    )}
                    {safeRepoUrl && (
                        <a
                            href={safeRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.linkIcon}
                            aria-label={`${project.title} on GitHub`}
                        >
                            <FiGithub aria-hidden="true" />
                        </a>
                    )}
                </div>
            </div>

            <div className={styles.cardBody}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
            </div>

            <div className={styles.cardFooter}>
                <div className={styles.techList}>
                    {project.language && (
                        <span className={styles.tech}>{project.language}</span>
                    )}
                </div>
                <div className={styles.stats}>
                    <span className={styles.stat}>
                        <FiStar /> {project.stars}
                    </span>
                    <span className={styles.stat}>
                        <FiGitBranch /> {project.forks}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
