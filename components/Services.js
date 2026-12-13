"use client";
import { useState } from "react";
import Link from "next/link";
import { SERVICES } from "../data/services";

const detailPages = [
  "/advisory",
  "/advisory",
  "/research",
  "/training",
  "/training",
  "/project-delivery",
  "/project-delivery",
  "/advisory",
  "/advisory",
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="service-grid">
      {SERVICES.map((s, i) => {
        const open = openIndex === i;
        return (
          <article key={s.title} className={"service-tile" + (open ? " open" : "")}>
            <button
              aria-expanded={open}
              aria-controls={`p${i}`}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              <span className="ic">{s.icon}</span>
              <span className="t">{s.title}</span>
              <span className="pm" aria-hidden="true">+</span>
            </button>
            <div className="panel" id={`p${i}`}>
              <div>
                <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
                <Link className="service-detail-link" href={detailPages[i]}>
                  Explore this service <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
