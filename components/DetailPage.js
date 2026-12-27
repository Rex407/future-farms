"use client";

import Link from "next/link";
import { useSiteContent } from "./SiteContentProvider";

export default function DetailPage({ eyebrow, title, description, image, imageAlt, sections, titleKey, descriptionKey, imageKey }) {
  const { content } = useSiteContent();

  return (
    <>
      <section className="detail-hero">
        <div className="wrap detail-hero-grid">
          <div>
            <p className="eyebrow"><span /> {eyebrow}</p>
            <h1>{content.copy[titleKey] || title}</h1>
            <p className="detail-lede">{content.copy[descriptionKey] || description}</p>
            <Link className="btn" href="/contact">Discuss your project <span aria-hidden="true">→</span></Link>
          </div>
          <img src={content.images[imageKey] || image} alt={imageAlt} />
        </div>
      </section>
      <section className="detail-content">
        <div className="wrap">
          <p className="section-kicker">How we can help</p>
          <div className="detail-section-grid">
            {sections.map((section, index) => (
              <article key={section.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
                <ul>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="detail-cta">
        <div className="wrap detail-cta-inner">
          <div>
            <p className="section-kicker light">Start a conversation</p>
            <h2>Let’s find the right next step for your work.</h2>
          </div>
          <Link className="btn" href="/contact">Request a consultation <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
