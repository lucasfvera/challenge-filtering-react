import { Fragment, useState, type ChangeEvent, type FocusEvent } from "react";
import type { Book } from "../mocks/books";
import styles from "./styles.module.css";

interface BookListProps {
    books: Book[];
}

type FilterKey = Exclude<keyof Book, "id">;

type FilterValue<T extends FilterKey> = {
    label: string;
    value: string;
    type: "text" | "number";
    name: T;
    isActive: boolean;
};

type Filter = Partial<{
    [key in FilterKey]: FilterValue<key>;
}>;

// interface Filter {
//         [key: FilterKey]: FilterValue
//     }

export const BookList = ({ books }: BookListProps) => {
    // const [authorFilter, setAuthorFilter] = useState("");
    const [filters, setFilters] = useState<Filter>({
        author: {
            label: "Author",
            value: "",
            type: "text",
            name: "author",
            isActive: false,
        },
        title: {
            label: "Title",
            value: "",
            type: "text",
            name: "title",
            isActive: false,
        },
        genre: {
            label: "Genre",
            value: "",
            type: "text",
            name: "genre",
            isActive: false,
        },
    });

    const [activeFilters, setActiveFilters] = useState<FilterKey[]>([]);

    const changeHandlerFilter = (
        e: ChangeEvent<HTMLInputElement & { name: FilterKey }>
    ) => {
        const target = e.target.name;
        const value = e.target.value;

        setFilters((prev) => ({
            ...prev,
            [target]: {
                ...prev[target],
                value: value,
            },
        }));
    };

    const onFocusHandler = (
        e: FocusEvent<HTMLInputElement & { name: FilterKey }>
    ) => {
        const target = e.target.name;

        setActiveFilters((prev) => [...prev, target]);
    };

    const onBlurHandler = (
        e: FocusEvent<HTMLInputElement & { name: Filter }>
    ) => {
        const target = e.target.name;
        const value = e.target.value;

        setActiveFilters((prev) =>
            value ? prev : prev.filter((f) => f !== target)
        );
    };

    // const filterMethod = (booksToFilter: Book[] ) => {

    //     const finalBooks = Object.entries(filters).reduce(
    //         (acc, [filterName, filterValue]) => {
    //             const newAcc = acc.filter((book) =>
    //                 book[filterName]
    //                     .toLowerCase()
    //                     .includes(filterValue.value.toLowerCase())
    //             );
    //             return newAcc;
    //         },
    //         booksToFilter
    //     );

    //     return finalBooks;
    // };

    const optimizedFilterMethod = (booksToFilter: Book[]) => {
        let filteredBooks = [...booksToFilter];
        activeFilters.forEach((fil) => {
            filteredBooks = filteredBooks.filter((book) =>
                book[fil]
                    .toString()
                    .toLowerCase()
                    .includes(filters[fil]?.value.toLowerCase() || "")
            );
        });

        return filteredBooks;
    };

    return (
        <>
            {Object.entries(filters).map(([filterName, filterValue]) => (
                <Fragment key={filterName}>
                    <label htmlFor={`${filterName}-input`}>
                        {filterValue.label}
                    </label>
                    <input
                        name={filterName}
                        id={`${filterName}-input`}
                        value={filterValue.value}
                        onChange={changeHandlerFilter}
                        type={filterValue.type}
                        onFocus={onFocusHandler}
                        onBlur={onBlurHandler}
                    />
                </Fragment>
            ))}
            {/* <label htmlFor="author-input">Author</label>
            <input
                name="author"
                id="author-input"
                value={authorFilter}
                onChange={(e) => setAuthorFilter(e.target.value)}
                type="text"
            /> */}
            <div className={styles.bookList}>
                {optimizedFilterMethod(books).map((book) => (
                    <div key={book.id} className={styles.bookContainer}>
                        <p>Title: {book.title}</p>
                        <p>Author: {book.author}</p>
                        <p>Country: {book.country}</p>
                        <p>Genre: {book.genre}</p>
                        <p>Year: {book.year}</p>
                    </div>
                ))}
            </div>
        </>
    );
};
