import FeaturedProjects from "@/components/portfolio/FeaturedProjects";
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
                accent="Projects"
                subtitle="Featured cloud platforms and study labs I've built, alongside interesting open-source repositories I've starred on GitHub."
            />

            <FeaturedProjects />

            <section aria-labelledby="starred-repos-heading">
                <div style={{ marginBottom: '28px' }}>
                    <h2 id="starred-repos-heading" style={{ fontSize: '26px', marginBottom: '8px' }}>
                        Starred on GitHub
                    </h2>
                    <p style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>
                        Open-source tools and projects I&apos;ve recently bookmarked.
                    </p>
                </div>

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
            </section>
        </div>
    );
}
