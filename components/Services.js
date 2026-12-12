"use client";
import { useState } from "react";
import { SERVICES } from "../data/services";

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="acc">
      {SERVICES.map((s, i) => {
        const open = openIndex === i;
        return (
          <div key={s.title} className={"item" + (open ? " open" : "")}>
            <button aria-expanded={open} aria-controls={`p${i}`} onClick={() => setOpenIndex(open ? null : i)}>
              <span className="ic">{s.icon}</span>
              <span className="t">{s.title}</span>
              <span className="pm">+</span>
            </button>
            <div className="panel" id={`p${i}`}>
              <div>
                <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
