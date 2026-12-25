import { useState } from "react";
import Logo from "./Logo.jsx";
import { business } from "../data.js";

const links = [
  ["#occasions", "Occasions"],
  ["#work", "Our work"],
  ["#hire", "Hire"],
  ["#package", "Package"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap header-row">
        <a href="#top" aria-label="Events Mementoes, back to top"><Logo /></a>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "open" : ""} aria-label="Main" onClick={() => setOpen(false)}>
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="nav-phone" href={`tel:${business.phoneLink}`}>{business.phoneDisplay}</a>
          <a className="btn btn-violet" href="#enquire">Enquire</a>
        </nav>
      </div>
    </header>
  );
}
