import { useEffect, useState, useTransition } from "react";
import "./App.css";
import { BookList } from "./components/BookList";
import { books, type Book } from "./mocks/books";

const fakeApiCall = (): Promise<{ books: Book[] }> =>
    new Promise((res) => setTimeout(() => res({ books }), 500));

function App() {
    const [books, setBooks] = useState<Book[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        startTransition(async () => {
            const data = await fakeApiCall();
            startTransition(() => {
                setBooks(data.books);
            });
        });
    }, []);

    return (
        <>
            <h1>Book List</h1>

            {isPending ? <div>Loading...</div> : <BookList books={books} />}
        </>
    );
}

export default App;
