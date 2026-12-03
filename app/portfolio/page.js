import ProjectCard from "@/components/portfolio/ProjectCard";
import PageHeader from "@/components/shared/PageHeader";
import { fetchStarredRepos } from "@/lib/github";
import styles from "@/components/portfolio/Portfolio.module.scss";

export const metadata = {
    title: "Portfolio | Louis Philip",
    description: "Featured cloud projects, study labs, and repositories I've starred on GitHub.",
};

export default async function Portfolio() {
    const projects = await fetchStarredRepos();

    return (
        <div className="container section">
            <PageHeader
                title="Portfolio &"
                accent="Stars"
                subtitle="A collection of interesting repositories I've discovered and starred on GitHub."
            />

            {projects.length > 0 ? (
                <div className={styles.grid}>
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            ) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
                    Unable to load starred repositories right now. Visit my{" "}
                    <a
                        href="https://github.com/louisphilip?tab=stars"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--primary-color)', textDecoration: 'underline' }}
                    >
                        GitHub stars
                    </a>{" "}
                    directly.
                </p>
            )}
        </div>
    );
}
