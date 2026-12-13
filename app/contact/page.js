import ContactForm from "../../components/ContactForm";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "Request a Consultation | Future Farms",
  description: "Tell Future Farms about your agricultural project and request a consultation.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="contact consultation-page">
        <div className="wrap grid">
          <div>
            <p className="section-kicker light">Let’s work together</p>
            <h1 className="sec-title">Request a consultation</h1>
            <p>Tell us what you are working on and what support you need. We’ll be in touch to discuss the next steps.</p>
            <ul className="details">
              <li><b>Email:</b> info@yourdomain.com</li>
              <li><b>Phone / WhatsApp:</b> +265 000 000 000</li>
              <li><b>Office:</b> Malawi</li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteShell>
  );
}
