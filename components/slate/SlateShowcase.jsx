"use client";

import { useState } from "react";
import Image from "next/image";
import { useSlateTheme } from "@/components/slate/SlateShell";
import styles from "@/app/slate/slate.module.scss";

const MODES = [
    {
        id: "matrix",
        label: "Matrix",
        dotClass: styles.dotCyan,
        toneClass: styles.toneCyan,
        eyebrow: "Eisenhower Bento Grid",
        title: "Prioritize at a glance.",
        description:
            "Organize everything into four clear quadrants — Do First, Schedule, Delegate, and Declutter — plus an Inbox drop tray for lightning-fast capture.",
        highlights: [
            { title: "Tactile drag & drop", detail: "Move tasks across quadrants or reorder effortlessly." },
            { title: "Sunset Fade", detail: "Stale low-priority items gently fade so real priorities stand out." },
            { title: "OLED Dark & Crisp Light", detail: "Matches Apple system appearance (toggle top-right to preview)." },
        ],
        darkImage: "/slate/matrix-dark.png",
        lightImage: "/slate/matrix-light.png",
        alt: "Slate Matrix view showing Do First, Schedule, Delegate, and Declutter quadrants",
    },
    {
        id: "orbit",
        label: "Orbit Arena",
        dotClass: styles.dotCoral,
        toneClass: styles.toneCoral,
        eyebrow: "Gravity Canvas",
        title: "Physics-powered focus.",
        description:
            "Step back and see your workload orbiting around a glowing Do Now core. Pull urgent work inward or pan freely across the full spatial canvas.",
        highlights: [
            { title: "Gravitational proximity", detail: "Do First cards orbit close to the core; secondary tasks float outward." },
            { title: "Radial Action Wheel", detail: "Long-press or double-tap any node to inspect, edit, or focus." },
            { title: "Smooth 60fps gestures", detail: "Built natively for touch, trackpad, and mouse navigation." },
        ],
        darkImage: "/slate/orbit-arena.png",
        lightImage: "/slate/orbit-arena.png",
        alt: "Slate Orbit Arena view showing floating task cards around the Do Now core",
    },
    {
        id: "focus",
        label: "Deep Focus",
        dotClass: styles.dotAmber,
        toneClass: styles.toneAmber,
        eyebrow: "Rule of One",
        title: "One task. Zero clutter.",
        description:
            "Tap any task to isolate it in a distraction-free focus session with a wall-clock 25-minute countdown ring and one-tap Complete or Defer actions.",
        highlights: [
            { title: "Resilient timer ring", detail: "Tracks against wall clock so locking iPhone never loses time." },
            { title: "Gentle Defer", detail: "Reschedule without guilt or mark done with celebratory feedback." },
            { title: "Instant toggle", detail: "Jump smoothly back to Matrix or Orbit whenever you finish." },
        ],
        darkImage: "/slate/deep-focus.png",
        lightImage: "/slate/deep-focus.png",
        alt: "Slate Deep Focus screen showing a single priority task and 25-minute countdown timer",
    },
];

export default function SlateShowcase() {
    const { theme } = useSlateTheme();
    const [activeIndex, setActiveIndex] = useState(0);
    const activeMode = MODES[activeIndex];
    const imageSrc = theme === "light" ? activeMode.lightImage : activeMode.darkImage;

    const handleKeyDown = (event, idx) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            setActiveIndex((idx + 1) % MODES.length);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            setActiveIndex((idx - 1 + MODES.length) % MODES.length);
        }
    };

    return (
        <section className={styles.showcaseCard} aria-label="Interactive Slate app preview">
            <div className={styles.showcaseHeader}>
                <div className={styles.segmentedControl} role="tablist" aria-label="Slate workspace modes">
                    {MODES.map((mode, idx) => {
                        const selected = idx === activeIndex;
                        return (
                            <button
                                key={mode.id}
                                id={`tab-${mode.id}`}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                aria-controls={`panel-${mode.id}`}
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActiveIndex(idx)}
                                onKeyDown={(e) => handleKeyDown(e, idx)}
                                className={`${styles.segmentTab} ${selected ? styles.segmentTabActive : ""}`}
                            >
                                <span className={`${styles.segmentDot} ${mode.dotClass}`} aria-hidden="true" />
                                {mode.label}
                            </button>
                        );
                    })}
                </div>

                <div className={styles.tagStrip} aria-label="Quick capture smart tags">
                    <span className={`${styles.tagPill} ${styles.toneCoral}`}>
                        <code>#now</code>
                    </span>
                    <span className={`${styles.tagPill} ${styles.toneCyan}`}>
                        <code>#plan</code>
                    </span>
                    <span className={`${styles.tagPill} ${styles.toneAmber}`}>
                        <code>#who</code>
                    </span>
                    <span className={`${styles.tagPill} ${styles.toneLavender}`}>
                        <code>#drop</code>
                    </span>
                </div>
            </div>

            <div
                id={`panel-${activeMode.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeMode.id}`}
                className={styles.showcaseBody}
            >
                <div className={styles.showcaseCopy}>
                    <span className={`${styles.modeEyebrow} ${activeMode.toneClass}`}>
                        {activeMode.eyebrow}
                    </span>
                    <h2 className={styles.showcaseTitle}>{activeMode.title}</h2>
                    <p className={styles.showcaseDesc}>{activeMode.description}</p>

                    <ul className={styles.highlightList}>
                        {activeMode.highlights.map((item) => (
                            <li key={item.title}>
                                <span className={styles.bulletCheck} aria-hidden="true" />
                                <span>
                                    <strong>{item.title}:</strong> {item.detail}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.deviceStage}>
                    <div className={styles.deviceFrame}>
                        <Image
                            src={imageSrc}
                            alt={activeMode.alt}
                            width={720}
                            height={1564}
                            sizes="(max-width: 800px) 280px, 300px"
                            className={styles.deviceScreen}
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
