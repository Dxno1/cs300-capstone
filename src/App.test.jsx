
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, test, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import BooksPage from "./pages/BooksPage.jsx";

const sampleBooks = [
  {
    id: "books-01",
    title: "Robot Garden",
    creator: "Mina Reed",
    category: "Science fiction",
    minutes: 240,
    description: "A fictional science fiction book."
  },
  {
    id: "books-02",
    title: "River Sketches",
    creator: "Leo Park",
    category: "Art",
    minutes: 180,
    description: "A fictional art book."
  }
];

function renderBooksPage() {
  return render(
    <MemoryRouter>
      <BooksPage />
    </MemoryRouter>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("BooksPage", () => {
  test("shows a loading message while books load", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {}))
    );

    renderBooksPage();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading books..."
    );
  });

  test("displays books after successful loading", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => sampleBooks
      })
    );

    renderBooksPage();

    expect(
      await screen.findByRole("heading", {
        name: "Robot Garden"
      })
    ).toBeInTheDocument();

    expect(screen.getByText(/Mina Reed/)).toBeInTheDocument();
  });

  test("filters books using the search field", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => sampleBooks
      })
    );

    renderBooksPage();

    await screen.findByText("Robot Garden");

    fireEvent.change(screen.getByLabelText("Search books"), {
      target: { value: "River" }
    });

    expect(screen.getByText("River Sketches")).toBeInTheDocument();
    expect(screen.queryByText("Robot Garden")).not.toBeInTheDocument();
  });

  test("shows a message when no books match the search", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => sampleBooks
      })
    );

    renderBooksPage();

    await screen.findByText("Robot Garden");

    fireEvent.change(screen.getByLabelText("Search books"), {
      target: { value: "Unknown Book" }
    });

    expect(
      screen.getByText("No matching books found")
    ).toBeInTheDocument();
  });

  test("shows an error message when book loading fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network error"))
    );

    renderBooksPage();

    expect(
      await screen.findByRole("heading", {
        name: "Unable to load books"
      })
    ).toBeInTheDocument();
  });
});
