
import { NavLink } from "react-router";

export default function Navigation() {
  return (
    <nav className="navigation" aria-label="Main navigation">
      <NavLink to="/books">
        Browse Books
      </NavLink>

      <NavLink to="/plan" end>
        My Reading Plan
      </NavLink>

      <NavLink to="/plan/new">
        Add Reading Session
      </NavLink>
    </nav>
  );
}
