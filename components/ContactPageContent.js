"use client";

import ContactForm from "./ContactForm";
import SiteShell from "./SiteShell";
import { useSiteContent } from "./SiteContentProvider";

export default function ContactPageContent() {
  const { content } = useSiteContent();

  return (
    <SiteShell>
      <section className="contact consultation-page">
        <div className="wrap grid">
          <div>
            <p className="section-kicker light">Let’s work together</p>
            <h1 className="sec-title">{content.copy.contactTitle}</h1>
            <p>{content.copy.contactDescription}</p>
            <ul className="details">
              <li><b>Email:</b> {content.contact.email}</li>
              <li><b>Phone / WhatsApp:</b> {content.contact.phone}</li>
              <li><b>Office:</b> {content.contact.office}</li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteShell>
  );
}
