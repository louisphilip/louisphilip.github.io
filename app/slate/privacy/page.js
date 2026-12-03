import Link from "next/link";
import PageHeader from "@/components/shared/PageHeader";
import styles from "../slate.module.scss";

export const metadata = {
    title: "Slate Privacy Policy | Louis Philip",
    description:
        "Privacy Policy for Slate — how your tasks, account information, and voice input are handled across iOS, iPadOS, macOS, and Web.",
};

export default function SlatePrivacyPage() {
    return (
        <div className="container section">
            <PageHeader
                title="Slate"
                accent="Privacy Policy"
                subtitle="Your tasks are personal. Here is exactly what data Slate handles, why, and how you stay in full control."
            />

            <div className={styles.wrapper}>
                <nav className={styles.subnav} aria-label="Slate navigation">
                    <Link href="/slate" className={styles.subnavLink}>
                        Overview
                    </Link>
                    <Link href="/slate/support" className={styles.subnavLink}>
                        Support &amp; FAQ
                    </Link>
                    <Link
                        href="/slate/privacy"
                        className={`${styles.subnavLink} ${styles.subnavLinkActive}`}
                    >
                        Privacy Policy
                    </Link>
                    <Link href="/slate/terms" className={styles.subnavLink}>
                        Terms of Use
                    </Link>
                </nav>

                <article className={styles.proseCard}>
                    <p className={styles.meta}>Last updated: December 3, 2026</p>

                    <div className={styles.sectionBlock}>
                        <h2>1. Overview</h2>
                        <p>
                            Slate (&ldquo;the App&rdquo;) is a task and priority management application
                            developed by Louis Philip Shahim. We designed Slate to be local-first and
                            privacy-respecting: we do not sell your personal information, we do not run
                            third-party advertising SDKs, and we do not track you across apps or
                            websites.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>2. Data You Create &amp; Local-First Usage</h2>
                        <p>
                            You can use Slate without creating an account. When used offline or without
                            signing in, your tasks and preferences are stored locally on your device
                            and are not transmitted to our servers.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>3. Optional Account &amp; Cloud Sync</h2>
                        <p>
                            If you choose to enable cloud sync by signing in with{" "}
                            <strong>Sign in with Apple</strong> or <strong>Google Sign-In</strong>,
                            Slate uses Google Firebase Authentication and Cloud Firestore to sync your
                            tasks across your devices. In that case, we process only:
                        </p>
                        <ul>
                            <li>
                                <strong>Account Identifier &amp; Email:</strong> A unique user ID and
                                the email address provided by Apple (including Hide My Email relays) or
                                Google, used solely to authenticate your account and isolate your data.
                            </li>
                            <li>
                                <strong>User Task Data:</strong> Task titles, priority quadrants, due
                                dates, completion status, and layout metadata, stored exclusively under
                                your private user partition and encrypted in transit (TLS) and at rest.
                            </li>
                        </ul>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>4. Microphone &amp; Speech Recognition</h2>
                        <p>
                            If you grant Microphone and Speech Recognition permissions to dictate tasks,
                            audio is processed transiently by Apple&rsquo;s system speech recognition
                            framework solely to convert your speech into task text. Slate does not
                            record, store, or transmit raw audio files to our servers.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>5. No Tracking or Third-Party Advertising</h2>
                        <p>
                            Slate does not integrate advertising networks, data brokers, or cross-app
                            tracking technologies (IDFA / App Tracking Transparency tracking is not
                            used).
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>6. Subscriptions &amp; Purchases</h2>
                        <p>
                            Paid subscriptions or lifetime purchases are processed directly by Apple
                            through the App Store (StoreKit). We do not receive or store your payment
                            card details; we only receive anonymous purchase receipts or entitlement
                            statuses needed to unlock Pro features.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>7. Data Retention &amp; Account Deletion</h2>
                        <p>
                            You remain in full control of your data. You can delete individual tasks at
                            any time, sign out to stop syncing, or permanently delete your account and
                            all associated cloud data directly within the app (or by emailing{" "}
                            <a href="mailto:me@louisphilipshahim.com">me@louisphilipshahim.com</a>).
                            Once deleted, cloud task records are permanently purged.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>8. Children&rsquo;s Privacy</h2>
                        <p>
                            Slate is not directed to children under 13 and does not knowingly collect
                            personal data from children under 13.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>9. Changes to This Policy</h2>
                        <p>
                            We may update this Privacy Policy as Slate evolves (for example, as
                            client-side end-to-end encryption rolls out). Any updates will be posted on
                            this page with an updated effective date.
                        </p>
                    </div>

                    <div className={styles.sectionBlock}>
                        <h2>10. Contact</h2>
                        <p>
                            Questions or privacy requests? Email{" "}
                            <a href="mailto:me@louisphilipshahim.com">me@louisphilipshahim.com</a>.
                        </p>
                    </div>
                </article>
            </div>
        </div>
    );
}
