import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const linkClass = (path) =>
    `text-white text-lg font-bold uppercase px-3 py-2 ${
      location.pathname === path ? "bg-[#1abc9c] rounded-md" : "hover:text-[#1abc9c]"
    }`;

  return (
    <header className="bg-[#2c3e50] fixed top-0 left-0 w-full z-50">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold uppercase">
          Start Framework
        </Link>

        <button
          className="text-white text-2xl md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav
          className={`${
            open ? "flex" : "hidden"
          } flex-col md:flex md:flex-row gap-4 absolute md:static top-full left-0 w-full md:w-auto bg-[#2c3e50] md:bg-transparent px-6 md:px-0`}
        >
          <Link to="/about" className={linkClass("/about")}>
            About
          </Link>
          <Link to="/portfolio" className={linkClass("/portfolio")}>
            Portfolio
          </Link>
          <Link to="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
