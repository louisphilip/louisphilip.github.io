import Image from "next/image";
import styles from "../slate.module.scss";

export const metadata = {
    title: "Support & FAQ",
    description:
        "Get help with Slate on iPhone, iPad, and Mac — keyboard shortcuts, drag-and-drop tips, cloud sync, account deletion, and direct support.",
};

export default function SlateSupportPage() {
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
                    Slate <span className={styles.accentText}>Support</span>
                </h1>
                <p>
                    Quick answers, keyboard shortcuts, and direct support for Slate on iPhone,
                    iPad, and Mac.
                </p>
            </div>

            <div className={styles.wrapper}>

                <section className={styles.proseCard}>
                    <div className={styles.sectionBlock}>
                        <h2>Contact Support</h2>
                        <p>
                            Have a question, found a bug, or want to request a feature? Reach out
                            directly and I&rsquo;ll get back to you as soon as possible.
                        </p>
                        <div className={styles.ctaRow}>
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

                    <div className={styles.sectionBlock}>
                        <h2>macOS Keyboard Shortcuts</h2>
                        <ul>
                            <li>
                                <span className={styles.kbd}>⌥Space</span> or{" "}
                                <span className={styles.kbd}>⌘⇧Space</span> — Open Quick Entry from
                                anywhere on Mac
                            </li>
                            <li>
                                <span className={styles.kbd}>⌥0</span> –{" "}
                                <span className={styles.kbd}>⌥4</span> (or{" "}
                                <span className={styles.kbd}>⌘0</span> –{" "}
                                <span className={styles.kbd}>⌘4</span>) — Assign Inbox, Do First,
                                Schedule, Delegate, or Declutter in Quick Entry &amp; Edit Task
                            </li>
                            <li>
                                <span className={styles.kbd}>⌘Enter</span> — Save task
                            </li>
                            <li>
                                <span className={styles.kbd}>Esc</span> — Close modal or exit Spotlight
                            </li>
                        </ul>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>Frequently Asked Questions</h2>
                        <ul>
                            <li>
                                <strong>How do I move tasks between priorities?</strong> In Matrix view,
                                grab the drag handle (<span className={styles.kbd}>≡</span>) on any task
                                card to drag immediately across quadrants on iOS or macOS (or press and
                                hold on touch screens). In Orbit view, drag any node onto the
                                4-quadrant drop dock that appears at the bottom of the screen.
                            </li>
                            <li>
                                <strong>How do I edit a task&rsquo;s text or priority?</strong> Tap the
                                pencil icon on any Matrix task card, double-tap a node in Orbit view,
                                or tap the headline in Spotlight mode.
                            </li>
                            <li>
                                <strong>How do I switch between Matrix and Orbit views?</strong> Open
                                the sidebar and choose your preferred default workspace view (Matrix or
                                Orbit).
                            </li>
                            <li>
                                <strong>How do I delete my account and cloud data?</strong> You can
                                request or perform permanent account and cloud data deletion from
                                Settings or by emailing{" "}
                                <a href="mailto:me@louisphilipshahim.com?subject=Slate%20Account%20Deletion">
                                    me@louisphilipshahim.com
                                </a>
                                .
                            </li>
                        </ul>
                    </div>
                </section>
            </div>
        </>
    );
}
