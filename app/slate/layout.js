import SlateShell from "@/components/slate/SlateShell";

export const metadata = {
    title: {
        default: "Slate — Focus & Task Matrix",
        template: "%s — Slate",
    },
    description:
        "Turn mental clutter into calm focus with Eisenhower Matrix, Orbit canvas, and Spotlight mode on iPhone, iPad, and Mac.",
};

export default function SlateLayout({ children }) {
    return <SlateShell>{children}</SlateShell>;
}
