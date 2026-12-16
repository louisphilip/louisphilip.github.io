import Image from "next/image";
import Link from "next/link";
import SlateShowcase from "@/components/slate/SlateShowcase";
import styles from "./slate.module.scss";

export const metadata = {
    title: "Slate — Focus & Task Matrix",
    description:
        "Turn mental clutter into calm focus. Prioritize visually with an Eisenhower Matrix, Orbit Arena, and distraction-free Deep Focus mode on iPhone, iPad, and Mac.",
};

const QUADRANT_CARDS = [
    {
        badge: "Do First · #now",
        toneClass: styles.toneCoral,
        cardClass: styles.quadrantCoral,
        title: "Eisenhower Matrix",
        description:
            "Organize what matters across Do First, Schedule, Delegate, and Declutter with effortless drag-and-drop and instant inline editing.",
    },
    {
        badge: "Schedule · #plan",
        toneClass: styles.toneCyan,
        cardClass: styles.quadrantCyan,
        title: "Interactive Orbit Arena",
        description:
            "Step back onto a living gravitational canvas, pan smoothly, and pull urgent work inward toward your glowing Do Now core.",
    },
    {
        badge: "Delegate · #who",
        toneClass: styles.toneAmber,
        cardClass: styles.quadrantAmber,
        title: "Rule of One Deep Focus",
        description:
            "Tap any task to isolate it in a distraction-free 25-minute timer session with gentle Defer and celebratory Complete feedback.",
    },
    {
        badge: "Declutter · #drop",
        toneClass: styles.toneLavender,
        cardClass: styles.quadrantLavender,
        title: "Instant Capture & Sunset Fade",
        description:
            "Capture thoughts anywhere on Mac (⌥Space / ⌘⇧Space) or via voice, auto-route hashtags, and let untouched clutter fade naturally.",
    },
];

export default function SlatePage() {
    return (
        <>
            <div className={styles.pageIntro}>
                <Image
                    src="/slate-app-icon.png"
                    alt="Slate app icon"
                    width={72}
                    height={72}
                    className={styles.heroAppIcon}
                    priority
                />
                <span className={styles.platformPill}>
                    <span className={styles.platformDot} aria-hidden="true" />
                    iPhone · iPad · Mac
                </span>
                <h1>Focus without the noise.</h1>
                <p>
                    Turn mental clutter into calm clarity. Prioritize visually with a tactile
                    Eisenhower Matrix, spatial Orbit Arena, and distraction-free Deep Focus.
                </p>
                <div className={styles.ctaRow}>
                    <Link href="/slate/support" className={styles.primaryBtn}>
                        Get Support &amp; Shortcuts
                    </Link>
                    <Link href="/slate/privacy" className={styles.secondaryBtn}>
                        Privacy Policy
                    </Link>
                </div>
            </div>

            <div className={styles.wrapper}>
                <SlateShowcase />

                <div className={styles.sectionHeaderRow}>
                    <h2>Four quadrants. Zero friction.</h2>
                    <p>Every workflow in Slate shares the same calm, physics-inspired clarity.</p>
                </div>

                <section className={styles.bentoGrid} aria-label="Core Slate capabilities">
                    {QUADRANT_CARDS.map((card) => (
                        <div key={card.title} className={`${styles.bentoCard} ${card.cardClass}`}>
                            <div className={styles.quadrantHeader}>
                                <span className={`${styles.modeEyebrow} ${card.toneClass}`}>
                                    {card.badge}
                                </span>
                            </div>
                            <h3 className={styles.cardTitle}>{card.title}</h3>
                            <p className={styles.cardText}>{card.description}</p>
                        </div>
                    ))}
                </section>

                <section className={styles.groupedCard}>
                    <div className={styles.sectionBlock}>
                        <h2>Local-First &amp; Private by Design</h2>
                        <p>
                            Slate works completely offline with zero account required. Optional cloud
                            sync keeps your tasks updated across iPhone, iPad, and Mac using Sign in
                            with Apple or Google — with zero third-party ad tracking and full in-app
                            account deletion.
                        </p>
                    </div>

                    <div className={styles.ctaRowStart}>
                        <Link href="/slate/support" className={styles.primaryBtn}>
                            Support &amp; FAQ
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
