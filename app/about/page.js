import Experience from "@/components/about/Experience";
import Skills from "@/components/about/Skills";
import PageHeader from "@/components/shared/PageHeader";
import styles from "@/components/about/About.module.scss";
import { bioData } from "@/data/bioData";

export const metadata = {
    title: "About | Louis Philip",
    description: "Learn more about my experience and skills.",
};

export default function About() {
    return (
        <div className="container section">
            <PageHeader title="About" accent="Me" subtitle={bioData.descTwo} />

            <div className={styles.aboutGrid}>
                <Experience />
                <Skills />
            </div>
        </div>
    );
}
