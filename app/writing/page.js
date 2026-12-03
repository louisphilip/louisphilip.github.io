import WritingContent from "@/components/writing/WritingContent";
import PageHeader from "@/components/shared/PageHeader";

export const metadata = {
    title: "Writing | Louis Philip",
    description: "Thoughts on software engineering, cloud architecture, and more.",
};

export default function Writing() {
    return (
        <div className="container section">
            <PageHeader
                title="Writing &"
                accent="Essays"
                subtitle="I write about cloud computing, software architecture, and my journey in tech. Check out my latest articles from Medium."
            />

            <WritingContent />
        </div>
    );
}
