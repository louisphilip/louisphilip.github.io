import Image from "next/image";
import Link from "next/link";
import styles from "./slate.module.scss";

export const metadata = {
    title: "Slate — Focus & Task Matrix",
    description:
        "Turn mental clutter into calm focus. Prioritize visually with an Eisenhower Matrix, Orbit canvas, and distraction-free Spotlight mode on iPhone, iPad, and Mac.",
};

const FEATURES = [
    {
        badge: "Prioritize",
        title: "Eisenhower Matrix",
        description:
            "Organize what matters into Do First, Schedule, Delegate, and Declutter with effortless drag-and-drop and instant inline editing.",
    },
    {
        badge: "Visualize",
        title: "Interactive Orbit Canvas",
        description:
            "Zoom out on your workload as a living spatial canvas, pan smoothly, and drag any task straight into the 4-quadrant priority dock.",
    },
    {
        badge: "Focus",
        title: "Spotlight Mode",
        description:
            "Tap any task to isolate it in a calm, distraction-free focus view with zero competing noise and subtle celebratory micro-interactions.",
    },
    {
        badge: "Capture",
        title: "Keystroke & Voice Entry",
        description:
            "Capture tasks from anywhere on Mac with global hotkeys (⌥Space / ⌘⇧Space), categorize with ⌥0–⌥4, or dictate tasks naturally with voice.",
    },
];

export default function SlatePage() {
    return (
        <>
            <div className={styles.pageIntro}>
                <Image
                    src="/slate-app-icon.png"
                    alt="Slate app icon"
                    width={64}
                    height={64}
                    className={styles.heroAppIcon}
                    priority
                />
                <h1>
                    Focus &amp; <span className={styles.accentText}>Task Matrix</span>
                </h1>
                <p>
                    Turn mental clutter into calm focus. Designed for iPhone, iPad, and Mac with
                    local-first speed and privacy at its core.
                </p>
            </div>

            <div className={styles.wrapper}>

                <section className={styles.featureGrid}>
                    {FEATURES.map((feature) => (
                        <div key={feature.title} className={styles.card}>
                            <span className={styles.badge}>{feature.badge}</span>
                            <h2 className={styles.cardTitle}>{feature.title}</h2>
                            <p className={styles.cardText}>{feature.description}</p>
                        </div>
                    ))}
                </section>

                <section className={styles.proseCard}>
                    <div className={styles.sectionBlock}>
                        <h2>Local-First &amp; Private by Design</h2>
                        <p>
                            Slate works completely offline with zero account required. Optional cloud
                            sync lets you keep your tasks in sync across iPhone, iPad, and Mac using
                            Sign in with Apple or Google, with zero third-party ad tracking.
                        </p>
                    </div>

                    <div className={styles.ctaRow}>
                        <Link href="/slate/support" className={styles.primaryBtn}>
                            Get Support &amp; Shortcuts
                        </Link>
                        <Link href="/slate/privacy" className={styles.secondaryBtn}>
                            Read Privacy Policy
                        </Link>
                        <Link href="/slate/terms" className={styles.secondaryBtn}>
                            Terms of Use
                        </Link>
                    </div>
                </section>
            </div>
        </>
    );
}
