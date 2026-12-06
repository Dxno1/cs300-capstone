
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function loadBooks() {
      try {
        setStatus("loading");

        const response = await fetch(
          `${import.meta.env.BASE_URL}data/books.json`
        );

        if (!response.ok) {
          throw new Error("Unable to load books.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid book data.");
        }

        setBooks(data);
        setStatus(data.length === 0 ? "empty" : "success");
      } catch {
        setStatus("error");
      }
    }

    loadBooks();
  }, []);

  const filteredBooks = books.filter((book) => {
    const search = searchTerm.toLowerCase();

    return (
      book.title.toLowerCase().includes(search) ||
      book.creator.toLowerCase().includes(search) ||
      book.category.toLowerCase().includes(search)
    );
  });

  if (status === "loading") {
    return <p role="status">Loading books...</p>;
  }

  if (status === "error") {
    return (
      <section>
        <h2>Unable to load books</h2>
        <p>Please refresh the page and try again.</p>
      </section>
    );
  }

  if (status === "empty") {
    return (
      <section>
        <h2>No books available</h2>
        <p>There are currently no books in the collection.</p>
      </section>
    );
  }

  return (
    <section className="books-page">
      <div className="page-heading">
        <p className="eyebrow">YOUR NEXT CHAPTER</p>
        <h2>Explore the collection</h2>
        <p>
          Find a book that matches your interests and reading goals.
        </p>
      </div>

      <div className="search-container">
        <label htmlFor="book-search">Search books</label>

        <input
          id="book-search"
          className="search-field"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by title, creator, or category"
        />
      </div>

      {filteredBooks.length === 0 ? (
        <div className="empty-plan">
          <h3>No matching books found</h3>
          <p>Try another title, creator, or category.</p>
        </div>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <article className="book-card" key={book.id}>
              <span className="book-category">
                {book.category}
              </span>

              <h3>{book.title}</h3>

              <p>By {book.creator}</p>

              <p>{book.description}</p>

              <p>
                Estimated reading time: {book.minutes} minutes
              </p>

              <Link to={`/books/${book.id}`}>
                View book details
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
