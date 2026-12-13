import Link from "next/link";
import Header from "../components/Header";
import Services from "../components/Services";
import ContactForm from "../components/ContactForm";

// Deterministic heights so server and client render the same markup
const rows = Array.from({ length: 28 }, (_, i) => ({
  h: 45 + Math.abs(Math.sin(i * 12.9898) * 55),
  d: i * 0.03,
}));

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero-grain" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Agriculture consultancy</p>
              <h1>Better decisions.<br /><em>Stronger harvests.</em></h1>
              <p className="hero-lede">
                Practical expertise that connects farms, organisations and communities
                to resilient growth—from field planning to market opportunity.
              </p>
              <div className="cta">
                <Link className="btn" href="/contact">Request a consultation <span aria-hidden="true">→</span></Link>
                <a className="btn text-btn" href="#services">Explore our services</a>
              </div>
            </div>
            <div className="hero-visual" aria-label="Stylised agricultural field">
              <img src="/hero-farm.jpg" alt="Agricultural field in warm evening light" />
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
              <h2>From understanding the field to strengthening the system.</h2>
            </div>
            <div className="about-copy">
              <p>
                We help agricultural projects and enterprises move from plan to results. Our work covers
                everything from crop and livestock advice on the farm to surveys, evaluations and market
                linkages for large programmes.
              </p>
              <p>
                Every engagement combines local understanding, technical rigour and practical delivery—
                so recommendations are useful, workable and ready for implementation.
              </p>
              <Link className="about-more-link" href="/about">More about Future Farms <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="wrap about-image-wrap">
            <img src="/about-farm.jpg" alt="Farmers and crops in productive agricultural fields" />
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
              <article><img src="/farmers.jpg" alt="Farmers working together in a field" /><div><span>01</span><h3>Farmers & cooperatives</h3><p>Advice, training and business support to build stronger enterprises.</p></div></article>
              <article><img src="/partners.jpg" alt="NGO and project partners in discussion" /><div><span>02</span><h3>NGOs & donors</h3><p>Baselines, evaluations, project design and MEAL for funded programmes.</p></div></article>
              <article><img src="/institutions.jpg" alt="Institutional team collaborating" /><div><span>03</span><h3>Government & institutions</h3><p>Extension capacity building, surveys and programme supervision.</p></div></article>
              <article><img src="/agribusiness.jpg" alt="Agricultural enterprise and cultivated land" /><div><span>04</span><h3>Agribusinesses</h3><p>Business plans, value chain development and market opportunities.</p></div></article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap grid">
            <div>
              <h2 className="sec-title">Request a consultation</h2>
              <p>Tell us about your project and we will reply with how we can help.</p>
              <ul className="details">
                <li><b>Email:</b> info@yourdomain.com</li>
                <li><b>Phone / WhatsApp:</b> +265 000 000 000</li>
                <li><b>Office:</b>address, Malawi</li>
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
        </div>
      </footer>
      <a className="wa" href="https://wa.me/265000000000" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
    </>
  );
}
