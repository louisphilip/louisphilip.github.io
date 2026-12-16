import SlateShell from "@/components/slate/SlateShell";

export const metadata = {
    title: {
        default: "Slate — Focus & Task Matrix",
        template: "%s — Slate",
    },
    description:
        "Turn mental clutter into calm focus with Eisenhower Matrix, Orbit canvas, and Spotlight mode on iPhone, iPad, and Mac.",
    icons: {
        icon: "/slate-app-icon.png",
        apple: "/slate-app-icon.png",
    },
    openGraph: {
        type: "website",
        siteName: "Slate",
        title: "Slate — Focus & Task Matrix",
        description:
            "Turn mental clutter into calm focus with Eisenhower Matrix, Orbit canvas, and Spotlight mode on iPhone, iPad, and Mac.",
        images: [
            {
                url: "/slate-app-icon.png",
                width: 512,
                height: 512,
                alt: "Slate app icon",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: "Slate — Focus & Task Matrix",
        description:
            "Turn mental clutter into calm focus with Eisenhower Matrix, Orbit canvas, and Spotlight mode on iPhone, iPad, and Mac.",
        images: ["/slate-app-icon.png"],
    },
};

export default function SlateLayout({ children }) {
    return <SlateShell>{children}</SlateShell>;
}
