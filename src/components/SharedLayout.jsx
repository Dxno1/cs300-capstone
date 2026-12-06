import { Outlet } from "react-router";
import Navigation from "./Navigation.jsx";

export default function SharedLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-content">
          <p className="site-label">READING EXPLORER</p>
          <h1>Find your next reading adventure.</h1>
          <p className="header-description">
            Browse books, explore details, and plan your reading time.
          </p>
        </div>

        <Navigation />
      </header>

      <main className="main-content" id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Reading Explorer and Planner</p>
      </footer>
    </div>
  );
}