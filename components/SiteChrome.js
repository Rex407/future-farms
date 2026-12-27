"use client";

import { useSiteContent } from "./SiteContentProvider";

export default function SiteChrome() {
  const { content } = useSiteContent();
  const whatsapp = content.contact.whatsapp.replace(/\D/g, "");

  return (
    <>
      <footer>
        <div className="wrap">
          <span>&copy; {new Date().getFullYear()} Future Farms Agriculture Consultancy</span>
          <span>{content.contact.office}</span>
          <a className="footer-admin-link" href="/admin">Admin</a>
        </div>
      </footer>
      <a className="wa" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
        WhatsApp us
      </a>
    </>
  );
}
