"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  ["/about", "About"],
  ["/advisory", "Advisory"],
  ["/research", "Research"],
  ["/training", "Training"],
  ["/project-delivery", "Project delivery"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="Future Farms home" onClick={() => setOpen(false)}>
          <span className="logo-mark" aria-hidden="true">F</span>
          <span className="logo-name">Future <b>Farms</b></span>
        </Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
          <span className="sr-only">Menu</span>
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}><Link href={href} onClick={() => setOpen(false)}>{label}</Link></li>
            ))}
            <li><Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Request a consultation</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
