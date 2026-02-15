import { Link } from "react-router-dom";
import "./Header.css";

export function Header() {
  return (
    <>
      <div className="header-container">
        <header className="header">
          <nav>
            <ul className="nav-links">
              <li className="nav-link">
                <Link to="/">Home</Link>
              </li>
              <li className="nav-link">
                <Link to="/about">About</Link>
              </li>
              <li className="nav-link">
                <Link to="/projects">Projects</Link>
              </li>
              <li className="nav-link">
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </header>
      </div>
    </>
  );
}
