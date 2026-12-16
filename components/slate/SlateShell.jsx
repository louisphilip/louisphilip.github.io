"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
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

const THEME_STORAGE_KEY = "slate-microsite-theme";

const SlateThemeContext = createContext({
    theme: "dark",
    toggleTheme: () => {},
});

export function useSlateTheme() {
    return useContext(SlateThemeContext);
}

function SunIcon() {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
    );
}

function subscribeToTheme(callback) {
    if (typeof window === "undefined") return () => {};
    const mql = window.matchMedia?.("(prefers-color-scheme: light)");
    window.addEventListener("storage", callback);
    window.addEventListener("slate-theme-change", callback);
    mql?.addEventListener?.("change", callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("slate-theme-change", callback);
        mql?.removeEventListener?.("change", callback);
    };
}

function getThemeSnapshot() {
    try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return saved;
        if (window.matchMedia?.("(prefers-color-scheme: light)").matches) {
            return "light";
        }
    } catch {
        // Fallback to OLED dark mode when storage is unavailable.
    }
    return "dark";
}

function getServerThemeSnapshot() {
    return "dark";
}

export default function SlateShell({ children }) {
    const pathname = usePathname();
    const theme = useSyncExternalStore(
        subscribeToTheme,
        getThemeSnapshot,
        getServerThemeSnapshot,
    );

    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
            window.dispatchEvent(new Event("slate-theme-change"));
        } catch {
            // Ignore storage write errors in private browsing.
        }
    };

    const nextThemeLabel = theme === "dark" ? "Light" : "Dark";

    return (
        <SlateThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className={styles.standaloneRoot} data-slate-theme={theme}>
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

                        <div className={styles.topbarControls}>
                            <nav className={styles.topNav} aria-label="Slate navigation">
                                {SLATE_NAV.map((item) => {
                                    const active = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            aria-current={active ? "page" : undefined}
                                            className={`${styles.topNavLink} ${active ? styles.topNavLinkActive : ""}`}
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </nav>

                            <button
                                type="button"
                                onClick={toggleTheme}
                                className={styles.themeToggle}
                                aria-label={`Switch to ${nextThemeLabel} mode`}
                                title={`Switch to ${nextThemeLabel} mode`}
                            >
                                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                                <span className={styles.themeToggleLabel}>{nextThemeLabel}</span>
                            </button>
                        </div>
                    </div>
                </header>

                <main className={styles.standaloneMain}>{children}</main>

                <footer className={styles.slateFooter}>
                    <div className={styles.slateFooterInner}>
                        <span className={styles.footerBrand}>
                            <Image
                                src="/slate-app-icon.png"
                                alt=""
                                width={20}
                                height={20}
                                className={styles.footerIcon}
                            />
                            <span>© {new Date().getFullYear()} Slate. Designed for iPhone, iPad &amp; Mac.</span>
                        </span>
                        <div className={styles.footerLinks}>
                            <Link href="/slate">Overview</Link>
                            <Link href="/slate/support">Support</Link>
                            <Link href="/slate/privacy">Privacy Policy</Link>
                            <Link href="/slate/terms">Terms of Use</Link>
                        </div>
                    </div>
                </footer>
            </div>
        </SlateThemeContext.Provider>
    );
}
