import Contact from "@/components/contact/Contact";
import PageHeader from "@/components/shared/PageHeader";

export const metadata = {
    title: "Contact | Louis Philip",
    description: "Get in touch with me.",
};

export default function ContactPage() {
    return (
        <div className="container section">
            <PageHeader
                title="Get in"
                accent="Touch"
                subtitle="I'm always open to discussing new projects, cloud architecture ideas, or opportunities to collaborate."
            />

            <Contact />
        </div>
    );
}
