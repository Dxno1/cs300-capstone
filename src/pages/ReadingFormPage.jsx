
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

export default function ReadingFormPage({ onAddSession }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(
    searchParams.get("book") || ""
  );
  const [minutes, setMinutes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/books.json`
        );

        if (!response.ok) {
          throw new Error("Unable to load books.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("The book data has an invalid format.");
        }

        setBooks(data);
        setStatus(data.length === 0 ? "empty" : "success");
      } catch {
        setStatus("error");
      }
    }

    loadBooks();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    const readingMinutes = Number(minutes);

    const bookExists = books.some(
      (book) => book.id === selectedBook
    );

    if (!bookExists) {
      setErrorMessage("Please select a valid book.");
      return;
    }

    if (
      !Number.isInteger(readingMinutes) ||
      readingMinutes <= 0
    ) {
      setErrorMessage(
        "Enter a whole number of minutes greater than zero."
      );
      return;
    }

    onAddSession({
      id: crypto.randomUUID(),
      bookId: selectedBook,
      minutes: readingMinutes
    });

    navigate("/plan");
  }

  if (status === "loading") {
    return <p role="status">Loading the book selection...</p>;
  }

  if (status === "error") {
    return (
      <p role="alert">
        Unable to load the books. Please try again.
      </p>
    );
  }

  if (status === "empty") {
    return <p>No books are available to plan.</p>;
  }

  return (
    <section className="reading-form-page">
      <div className="page-heading">
        <p className="eyebrow">MAKE TIME TO READ</p>
        <h2>Plan a reading session</h2>
        <p>Choose a book and set your reading time.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="book-selection">
            Choose a book
          </label>

          <select
            id="book-selection"
            value={selectedBook}
            onChange={(event) => setSelectedBook(event.target.value)}
            required
          >
            <option value="">Select a book</option>

            {books.map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="reading-minutes">
            Planned reading minutes
          </label>

          <input
            id="reading-minutes"
            type="number"
            min="1"
            step="1"
            value={minutes}
            onChange={(event) => setMinutes(event.target.value)}
            placeholder="Example: 30"
            required
          />
        </div>

        {errorMessage && (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        )}

        <button type="submit">
          Add to my reading plan
        </button>
      </form>
    </section>
  );
}
