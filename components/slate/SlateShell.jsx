"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/app/slate/slate.module.scss";

const SLATE_NAV = [
    { href: "/slate", label: "Overview" },
    { href: "/slate/support", label: "Support" },
    { href: "/slate/privacy", label: "Privacy" },
    { href: "/slate/terms", label: "Terms" },
];

export default function SlateShell({ children }) {
    const pathname = usePathname();

    return (
        <div className={styles.standaloneRoot}>
            <header className={styles.slateTopbar}>
                <div className={styles.slateTopbarInner}>
                    <Link href="/slate" className={styles.brand}>
                        <Image
                            src="/slate-app-icon.png"
                            alt="Slate app icon"
                            width={28}
                            height={28}
                            className={styles.brandIcon}
                            priority
                        />
                        <span className={styles.brandName}>Slate</span>
                    </Link>

                    <nav className={styles.topNav} aria-label="Slate navigation">
                        {SLATE_NAV.map((item) => {
                            const active = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`${styles.topNavLink} ${active ? styles.topNavLinkActive : ""}`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </header>

            <main className={styles.standaloneMain}>{children}</main>

            <footer className={styles.slateFooter}>
                <div className={styles.slateFooterInner}>
                    <span>© {new Date().getFullYear()} Slate. All rights reserved.</span>
                    <div className={styles.footerLinks}>
                        <Link href="/slate/support">Support</Link>
                        <Link href="/slate/privacy">Privacy Policy</Link>
                        <Link href="/slate/terms">Terms of Use</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
