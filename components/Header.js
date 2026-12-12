"use client";
import { useState } from "react";

const links = [
  ["#about", "About"],
  ["#services", "Services"],
  ["#clients", "Who we serve"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top">Future<span>Farms</span></a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          Menu
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
