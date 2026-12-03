import { Inter, Outfit } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/shared/Footer";
import AnimatedBackground from "@/components/shared/AnimatedBackground";
import "../styles/globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-main",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://louisphilipshahim.com"),
  title: "Louis Philip | Personal Portfolio",
  description: "Personal website of Louis Philip - Cloud Architect, Software Engineer & Content Creator",
  openGraph: {
    type: "website",
    url: "https://louisphilipshahim.com",
    siteName: "Louis Philip",
    title: "Louis Philip | Personal Portfolio",
    description: "Personal website of Louis Philip - Cloud Architect, Software Engineer & Content Creator",
    images: [
      {
        url: "/me.webp",
        width: 800,
        height: 800,
        alt: "Louis Philip",
      },
    ],
  },
  twitter: {
    card: "summary",
    creator: "@louisphilip_s",
    title: "Louis Philip | Personal Portfolio",
    description: "Personal website of Louis Philip - Cloud Architect, Software Engineer & Content Creator",
    images: ["/me.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${inter.variable} ${outfit.variable}`}>
        <AnimatedBackground />
        <Header />
        <main style={{ minHeight: '100vh', paddingTop: 'var(--header-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
