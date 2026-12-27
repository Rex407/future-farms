"use client";
import { useState } from "react";
import Link from "next/link";
import { SERVICES } from "../data/services";
import { useSiteContent } from "./SiteContentProvider";

const detailPages = {
  advisory: "/advisory",
  agribusiness: "/advisory",
  research: "/research",
  cooperatives: "/training",
  training: "/training",
  projectDelivery: "/project-delivery",
  meal: "/project-delivery",
  markets: "/advisory",
  environment: "/advisory",
};

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);
  const { content } = useSiteContent();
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
              <span className="t">{s.title}<small>{content.serviceDescriptions[s.id]}</small></span>
              <span className="pm" aria-hidden="true">+</span>
            </button>
            <div className="panel" id={`p${i}`}>
              <div>
                <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
                <Link className="service-detail-link" href={detailPages[s.id]}>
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
