import Link from "next/link";
import styles from "../slate.module.scss";

export const metadata = {
    title: "Terms of Use",
    description:
        "Terms of Use (EULA) and subscription terms for Slate on iOS, iPadOS, macOS, and Web.",
};

export default function SlateTermsPage() {
    return (
        <>
            <div className={styles.pageIntro}>
                <h1>
                    Terms of <span className={styles.accentText}>Use</span>
                </h1>
                <p>
                    Simple, fair terms governing your use of Slate across Apple platforms and the
                    web.
                </p>
            </div>

            <div className={styles.wrapper}>

                <article className={styles.proseCard}>
                    <p className={styles.meta}>Last updated: December 3, 2026</p>

                    <div className={styles.sectionBlock}>
                        <h2>1. Acceptance of Terms</h2>
                        <p>
                            By downloading, accessing, or using Slate (&ldquo;the App&rdquo;), you agree
                            to be bound by these Terms of Use and our{" "}
                            <Link href="/slate/privacy">Privacy Policy</Link>. If you downloaded Slate
                            from the Apple App Store, Apple&rsquo;s Standard End User License Agreement
                            (EULA) also applies where required.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>2. License &amp; Acceptable Use</h2>
                        <p>
                            We grant you a personal, non-exclusive, non-transferable, revocable license
                            to use Slate for your personal or internal business productivity. You agree
                            not to reverse engineer, abuse cloud sync infrastructure, attempt
                            unauthorized access to other users&rsquo; data, or use the App for unlawful
                            purposes.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>3. Your Content</h2>
                        <p>
                            You retain 100% ownership of all tasks, notes, and content you create in
                            Slate. You grant us only the limited technical permission needed to store
                            and sync your data across your devices when you opt into Cloud Sync.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>4. Subscriptions, Trials &amp; Billing</h2>
                        <p>
                            Slate may offer optional paid subscriptions (such as Slate Pro Monthly or
                            Annual) and one-time Lifetime unlocks through the Apple App Store:
                        </p>
                        <ul>
                            <li>
                                Payment is charged to your Apple Account at confirmation of purchase
                                (or at the end of any free trial period).
                            </li>
                            <li>
                                Subscriptions automatically renew unless canceled at least 24 hours
                                before the end of the current billing period.
                            </li>
                            <li>
                                You can manage or cancel your subscription anytime in your Apple
                                Account Settings on iPhone, iPad, or Mac.
                            </li>
                            <li>
                                Refunds are handled directly by Apple in accordance with App Store
                                policies.
                            </li>
                        </ul>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>5. Service Availability &amp; Disclaimer</h2>
                        <p>
                            Slate is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
                            warranties of any kind, express or implied. While we work hard to keep your
                            data safe and reliable, we are not liable for any indirect, incidental, or
                            consequential damages arising from your use of the App.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>6. Termination</h2>
                        <p>
                            You may stop using Slate and delete your account at any time. We reserve
                            the right to suspend or terminate accounts that engage in abusive behavior
                            or threaten service stability.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>7. Contact</h2>
                        <p>
                            For questions about these Terms, contact{" "}
                            <a href="mailto:me@louisphilipshahim.com">me@louisphilipshahim.com</a>.
                        </p>
                    </div>
                </article>
            </div>
        </>
    );
}
