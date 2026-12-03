import Link from "next/link";
import { FiArrowRight, FiBookOpen, FiCloud, FiStar } from "react-icons/fi";
import styles from "./Highlights.module.scss";

const HIGHLIGHTS = [
    {
        id: "gcp-labs",
        badge: "Live Lab",
        title: "GCP Study Labs",
        description:
            "Interactive certification study ecosystem featuring a 30-question Data Engineer simulator, architecture decision wizards, and visual sketchnotes.",
        href: "/gcp-study-guides",
        cta: "Explore Study Labs",
        icon: FiCloud,
        featured: true,
    },
    {
        id: "quotes",
        badge: "Interactive",
        title: "Quotes to Live By",
        description:
            "Navigate a star constellation of the lines from books, mentors, and unexpected corners that have shaped how I think and lead.",
        href: "/quotes",
        cta: "Explore Constellation",
        icon: FiStar,
        featured: false,
    },
    {
        id: "writing",
        badge: "Essays",
        title: "Cloud & Tech Writing",
        description:
            "Deep-dives on Google Cloud, Terraform, serverless modernization, and lessons learned building resilient platforms.",
        href: "/writing",
        cta: "Read Articles",
        icon: FiBookOpen,
        featured: false,
    },
];

export default function Highlights() {
    return (
        <section className={`container ${styles.section}`} aria-labelledby="highlights-heading">
            <div className={styles.header}>
                <span className={styles.eyebrow}>Explore</span>
                <h2 id="highlights-heading" className={styles.heading}>
                    Featured <span className={styles.accent}>Highlights</span>
                </h2>
            </div>

            <div className={styles.grid}>
                {HIGHLIGHTS.map(({ id, badge, title, description, href, cta, icon: Icon, featured }) => (
                    <Link
                        key={id}
                        href={href}
                        className={`${styles.card} ${featured ? styles.featured : ""}`}
                    >
                        <div className={styles.cardTop}>
                            <div className={styles.iconBox} aria-hidden="true">
                                <Icon />
                            </div>
                            <span className={styles.badge}>{badge}</span>
                        </div>

                        <h3 className={styles.cardTitle}>{title}</h3>
                        <p className={styles.cardDesc}>{description}</p>

                        <span className={styles.cardCta}>
                            {cta} <FiArrowRight aria-hidden="true" />
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
