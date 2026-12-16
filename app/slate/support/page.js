import Image from "next/image";
import styles from "../slate.module.scss";

export const metadata = {
    title: "Support & FAQ",
    description:
        "Get help with Slate on iPhone, iPad, and Mac — smart tags, keyboard shortcuts, drag-and-drop tips, cloud sync, account deletion, and direct support.",
};

const SMART_TAGS = [
    { tag: "#now", label: "Do First", toneClass: styles.toneCoral },
    { tag: "#plan", label: "Schedule", toneClass: styles.toneCyan },
    { tag: "#who", label: "Delegate", toneClass: styles.toneAmber },
    { tag: "#drop", label: "Declutter", toneClass: styles.toneLavender },
];

const SHORTCUTS = [
    {
        action: "Open Quick Entry from anywhere on Mac",
        keys: ["⌥Space", "⌘⇧Space"],
    },
    {
        action: "Assign Inbox, Do First, Schedule, Delegate, or Declutter",
        keys: ["⌥0 – ⌥4", "⌘0 – ⌘4"],
    },
    {
        action: "Save task in Quick Entry or Edit modal",
        keys: ["⌘Enter"],
    },
    {
        action: "Dismiss modal or exit Spotlight Deep Focus",
        keys: ["Esc"],
    },
];

function ChevronIcon() {
    return (
        <svg
            className={styles.faqChevron}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <polyline points="6 9 12 15 18 9" />
        </svg>
    );
}

export default function SlateSupportPage() {
    return (
        <>
            <div className={styles.pageIntro}>
                <Image
                    src="/slate-app-icon.png"
                    alt="Slate app icon"
                    width={64}
                    height={64}
                    className={styles.heroAppIconCompact}
                    priority
                />
                <h1>Slate Support</h1>
                <p>
                    Quick answers, smart tags, Mac keyboard shortcuts, and direct support for Slate on
                    iPhone, iPad, and Mac.
                </p>
            </div>

            <div className={styles.wrapper}>
                <section className={styles.groupedCard}>
                    <div className={styles.sectionBlock}>
                        <h2>Contact Support</h2>
                        <p>
                            Have a question, found a bug, or want to request a feature? Reach out
                            directly and I&rsquo;ll get back to you as soon as possible.
                        </p>
                        <div className={styles.ctaRowStart}>
                            <a
                                href="mailto:me@louisphilipshahim.com?subject=Slate%20Support"
                                className={styles.primaryBtn}
                            >
                                Email me@louisphilipshahim.com
                            </a>
                            <a
                                href="https://github.com/louisphilip/slate/issues"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.secondaryBtn}
                            >
                                Report an Issue on GitHub
                            </a>
                        </div>
                    </div>
                </section>

                <section className={styles.groupedCard}>
                    <div className={styles.sectionBlock}>
                        <h2>Brain Dump Smart Tags</h2>
                        <p>
                            Include a shorthand hashtag or natural due date (such as{" "}
                            <strong>today</strong> or <strong>tomorrow</strong>) anywhere in Brain
                            Dump or Quick Entry to route tasks automatically.
                        </p>
                        <div className={styles.tagStrip}>
                            {SMART_TAGS.map((item) => (
                                <span key={item.tag} className={`${styles.tagPill} ${item.toneClass}`}>
                                    <code>{item.tag}</code>
                                    <span>· {item.label}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                <section className={styles.groupedList} aria-label="macOS keyboard shortcuts">
                    <div className={styles.groupedListHeader}>
                        <h2>macOS Keyboard Shortcuts</h2>
                        <p>Capture and organize tasks without lifting your hands from the keyboard.</p>
                    </div>
                    <div>
                        {SHORTCUTS.map((row) => (
                            <div key={row.action} className={styles.shortcutRow}>
                                <span className={styles.shortcutLabel}>{row.action}</span>
                                <span className={styles.shortcutKeys}>
                                    {row.keys.map((k) => (
                                        <kbd key={k} className={styles.kbd}>
                                            {k}
                                        </kbd>
                                    ))}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.groupedList} aria-label="Frequently asked questions">
                    <div className={styles.groupedListHeader}>
                        <h2>Frequently Asked Questions</h2>
                        <p>Everything you need to know about gestures, views, and account data.</p>
                    </div>

                    <div>
                        <details className={styles.faqItem} open>
                            <summary className={styles.faqSummary}>
                                <span>How do I move tasks between priorities?</span>
                                <ChevronIcon />
                            </summary>
                            <div className={styles.faqAnswer}>
                                In Matrix view, grab the drag handle (<kbd className={styles.kbd}>≡</kbd>)
                                on any task card to drag immediately across quadrants on iOS or macOS (or
                                press and hold on touch screens). In Orbit Arena, drag any card toward the
                                Do Now core or onto the 4-quadrant dock at the bottom.
                            </div>
                        </details>

                        <details className={styles.faqItem}>
                            <summary className={styles.faqSummary}>
                                <span>How do I edit a task&rsquo;s text, due date, or priority?</span>
                                <ChevronIcon />
                            </summary>
                            <div className={styles.faqAnswer}>
                                Tap the menu or pencil button on any Matrix task card, double-tap a node in
                                Orbit Arena, or tap the headline in Deep Focus mode.
                            </div>
                        </details>

                        <details className={styles.faqItem}>
                            <summary className={styles.faqSummary}>
                                <span>How do I switch between Matrix and Orbit views?</span>
                                <ChevronIcon />
                            </summary>
                            <div className={styles.faqAnswer}>
                                Open the navigation sidebar from the top-left button to choose your
                                default workspace view (Matrix or Orbit) and switch between Dark and Light
                                appearance.
                            </div>
                        </details>

                        <details className={styles.faqItem}>
                            <summary className={styles.faqSummary}>
                                <span>How do I delete my account and cloud data?</span>
                                <ChevronIcon />
                            </summary>
                            <div className={styles.faqAnswer}>
                                Open the navigation sidebar and select <strong>Delete Account</strong>{" "}
                                to permanently remove your authentication record and synced cloud tasks,
                                or email{" "}
                                <a href="mailto:me@louisphilipshahim.com?subject=Slate%20Account%20Deletion">
                                    me@louisphilipshahim.com
                                </a>
                                .
                            </div>
                        </details>
                    </div>
                </section>
            </div>
        </>
    );
}
