
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router";

import SharedLayout from "./components/SharedLayout.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import BookDetailsPage from "./pages/BookDetailsPage.jsx";
import ReadingFormPage from "./pages/ReadingFormPage.jsx";
import ReadingPlanPage from "./pages/ReadingPlanPage.jsx";

function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
    </section>
  );
}

export default function App() {
  const [sessions, setSessions] = useState(() => {
    try {
      const savedSessions = localStorage.getItem(
        "reading-explorer-sessions"
      );

      return savedSessions ? JSON.parse(savedSessions) : [];
    } catch {
      return [];
    }
  });

  const [books, setBooks] = useState([]);

  useEffect(() => {
    localStorage.setItem(
      "reading-explorer-sessions",
      JSON.stringify(sessions)
    );
  }, [sessions]);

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

        if (Array.isArray(data)) {
          setBooks(data);
        }
      } catch (error) {
        console.error("Reading plan book data error:", error);
      }
    }

    loadBooks();
  }, []);

  function handleAddSession(newSession) {
    setSessions((currentSessions) => [
      ...currentSessions,
      newSession
    ]);
  }

  return (
    <Routes>
      <Route element={<SharedLayout />}>
        <Route
          path="/"
          element={<Navigate to="/books" replace />}
        />

        <Route
          path="/books"
          element={<BooksPage />}
        />

        <Route
          path="/books/:id"
          element={<BookDetailsPage />}
        />

        <Route
          path="/plan"
          element={
            <ReadingPlanPage
              sessions={sessions}
              books={books}
            />
          }
        />

        <Route
          path="/plan/new"
          element={
            <ReadingFormPage
              onAddSession={handleAddSession}
            />
          }
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  );
}
