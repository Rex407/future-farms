"use client";

import { Fragment } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Services from "../components/Services";
import ContactForm from "../components/ContactForm";
import { useSiteContent } from "../components/SiteContentProvider";

export default function Home() {
  const { content } = useSiteContent();
  const heroTitle = content.copy.homeHeroTitle.split("\n");
  const aboutParagraphs = content.copy.aboutDescription.split("\n").filter(Boolean);

  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero-grain" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Agriculture consultancy</p>
              <h1>
                {heroTitle.map((line, index) => (
                  <Fragment key={`${index}-${line}`}>
                    {index > 0 && <br />}
                    {index === 1 ? <em>{line}</em> : line}
                  </Fragment>
                ))}
              </h1>
              <p className="hero-lede">
                {content.copy.homeHeroDescription}
              </p>
              <div className="cta">
                <Link className="btn" href="/contact">Request a consultation <span aria-hidden="true">→</span></Link>
                <a className="btn text-btn" href="#services">Explore our services</a>
              </div>
            </div>
            <div className="hero-visual" aria-label="Stylised agricultural field">
              <img src={content.images.homeHero} alt="Agricultural field in warm evening light" />
              <div className="hero-card">
                <span>Our approach</span>
                <strong>Grounded in evidence.<br />Built for impact.</strong>
              </div>
            </div>
          </div>
        </section>

        <div className="capabilities">
          <div className="wrap capability-list">
            <Link href="/advisory">Advisory</Link><b>•</b>
            <Link href="/research">Research</Link><b>•</b>
            <Link href="/training">Training</Link><b>•</b>
            <Link href="/project-delivery">Project delivery</Link><b>•</b>
            <span>Market development</span>
          </div>
        </div>

        <section id="about">
          <div className="wrap about">
            <div className="about-heading">
              <p className="section-kicker">About Future Farms</p>
              <h2>{content.copy.aboutHeading}</h2>
            </div>
            <div className="about-copy">
              {aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <Link className="about-more-link" href="/about">More about Future Farms <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="wrap about-image-wrap">
            <img src={content.images.about} alt="Farmers and crops in productive agricultural fields" />
            <div className="image-caption"><span>Local knowledge</span><b> + practical expertise</b></div>
          </div>
          <div className="wrap principles">
            <article>
              <span>01</span>
              <h3>Field-led thinking</h3>
              <p>Solutions shaped by real farming contexts and the people who know them.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Evidence-based action</h3>
              <p>Research, data and professional judgement turned into clear decisions.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Long-term capacity</h3>
              <p>Training and systems that help partners continue creating value.</p>
            </article>
          </div>
        </section>

        <section className="process">
          <div className="wrap process-grid">
            <div className="process-intro">
              <p className="section-kicker light">How we work</p>
              <h2>Clear thinking at every stage.</h2>
              <p>We move from insight to implementation with a structured, collaborative approach.</p>
            </div>
            <div className="process-steps">
              <article><span>1</span><div><h3>Understand</h3><p>Listen, assess context and define the right questions.</p></div></article>
              <article><span>2</span><div><h3>Design</h3><p>Build practical solutions around evidence and local realities.</p></div></article>
              <article><span>3</span><div><h3>Deliver</h3><p>Support implementation, learning and measurable progress.</p></div></article>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="wrap">
            <p className="section-kicker">What we do</p>
            <div className="services-heading">
              <h2 className="sec-title">Expertise across the agricultural value chain.</h2>
              <p>Technical depth and programme experience, organised around the support you need.</p>
            </div>
            <Services />
          </div>
        </section>

        <section id="clients">
          <div className="wrap">
            <p className="section-kicker">Who we work with</p>
            <h2 className="sec-title">Partners for practical progress.</h2>
            <div className="serve">
              <article><img src={content.images.farmers} alt="Farmers working together in a field" /><div><span>01</span><h3>Farmers & cooperatives</h3><p>Advice, training and business support to build stronger enterprises.</p></div></article>
              <article><img src={content.images.ngoPartners} alt="NGO and project partners in discussion" /><div><span>02</span><h3>NGOs & donors</h3><p>Baselines, evaluations, project design and MEAL for funded programmes.</p></div></article>
              <article><img src={content.images.institutions} alt="Institutional team collaborating" /><div><span>03</span><h3>Government & institutions</h3><p>Extension capacity building, surveys and programme supervision.</p></div></article>
              <article><img src={content.images.agribusiness} alt="Agricultural enterprise and cultivated land" /><div><span>04</span><h3>Agribusinesses</h3><p>Business plans, value chain development and market opportunities.</p></div></article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap grid">
            <div>
              <h2 className="sec-title">{content.copy.contactTitle}</h2>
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
      </main>

      <footer>
        <div className="wrap">
          <span>&copy; {new Date().getFullYear()} Future Farms Agriculture Consultancy</span>
          <span>Malawi</span>
          <Link className="footer-admin-link" href="/admin">Admin</Link>
        </div>
      </footer>
      <a className="wa" href="https://wa.me/265000000000" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
    </>
  );
}
