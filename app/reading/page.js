import ReadingList from "@/components/reading/ReadingList";
import PageHeader from "@/components/shared/PageHeader";
import { booksData } from "@/data/books";

export const metadata = {
    title: "Reading | Louis Philip",
    description: "A collection of books I've read and recommend.",
};

export default function Reading() {
    return (
        <div className="container section">
            <PageHeader
                title="Reading"
                accent="List"
                subtitle="Books are a uniquely portable magic. Here are some of the books that have shaped my thinking — mostly from my Audible library."
            />

            <ReadingList books={booksData} />
        </div>
    );
}
