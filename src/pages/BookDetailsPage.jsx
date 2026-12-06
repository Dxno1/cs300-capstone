import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

export default function BookDetailsPage() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function loadBook() {
      try {
        setStatus("loading");

        const response = await fetch(
          `${import.meta.env.BASE_URL}data/books.json`
        );

        if (!response.ok) {
          throw new Error("Unable to load book details.");
        }

        const books = await response.json();
        const selectedBook = books.find((item) => item.id === id);

        if (!selectedBook) {
          setStatus("not-found");
          return;
        }

        setBook(selectedBook);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }

    loadBook();
  }, [id]);

  if (status === "loading") {
    return <p role="status">Loading book details...</p>;
  }

  if (status === "error") {
    return <p role="alert">Unable to load this book. Please try again.</p>;
  }

  if (status === "not-found") {
    return (
      <section>
        <h2>Book not found</h2>
        <p>This book does not exist in the collection.</p>
        <Link to="/books">Return to books</Link>
      </section>
    );
  }

  return (
    <article className="book-details">
      <Link to="/books">← Back to books</Link>

      <p className="eyebrow">{book.category}</p>
      <h2>{book.title}</h2>
      <p>By {book.creator}</p>

      <p>{book.description}</p>

      <p>
        Estimated reading time: {book.minutes} minutes
      </p>

      <Link to={`/plan/new?book=${book.id}`}>
        Plan a reading session
      </Link>
    </article>
  );
}