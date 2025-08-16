import type { Book } from "../mocks/books";
import styles from "./styles.module.css";

interface BookProps {
    book: Book;
}

export const BookItem = ({ book }: BookProps) => (
    <div key={book.id} className={styles.bookContainer}>
        <p>Title: {book.title}</p>
        <p>Author: {book.author}</p>
        <p>Country: {book.country}</p>
        <p>Genre: {book.genre}</p>
        <p>Year: {book.year}</p>
    </div>
);
