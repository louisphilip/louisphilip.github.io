"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/shared/Footer";
import AnimatedBackground from "@/components/shared/AnimatedBackground";

export default function SiteChrome({ children }) {
    const pathname = usePathname();
    const isStandaloneSlate = pathname === "/slate" || pathname?.startsWith("/slate/");

    if (isStandaloneSlate) {
        return <>{children}</>;
    }

    return (
        <>
            <AnimatedBackground />
            <Header />
            <main style={{ minHeight: "100vh", paddingTop: "var(--header-height)" }}>
                {children}
            </main>
            <Footer />
        </>
    );
}
