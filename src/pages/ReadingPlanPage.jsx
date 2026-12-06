import { Link } from "react-router";

export default function ReadingPlanPage({ sessions, books }) {
  return (
    <section className="reading-plan-page">
      <div className="page-heading">
        <p className="eyebrow">YOUR READING GOALS</p>
        <h2>My Reading Plan</h2>
        <p>Review the reading sessions you have planned.</p>
      </div>

      <Link to="/plan/new">
        Add another reading session
      </Link>

      {sessions.length === 0 ? (
        <div className="empty-plan">
          <h3>Your reading plan is empty</h3>
          <p>Choose a book and schedule your first reading session.</p>
          <Link to="/books">Browse books</Link>
        </div>
      ) : (
        <div className="session-list">
          {sessions.map((session) => {
            const book = books.find(
              (item) => item.id === session.bookId
            );

            if (!book) {
              return null;
            }

            return (
              <article className="session-card" key={session.id}>
                <span className="book-category">{book.category}</span>

                <h3>{book.title}</h3>

                <p>By {book.creator}</p>

                <p>
                  Planned reading time: {session.minutes} minutes
                </p>

                <Link to={`/books/${book.id}`}>
                  View book details
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}