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
        <div className="hero">
          <div className="wrap">
            <h1>Practical agricultural expertise, from field to market.</h1>
            <p>
              Future Farms is an agriculture consultancy supporting farmers, cooperatives, businesses,
              NGOs and government programmes with advisory, research, training and project delivery.
            </p>
            <div className="cta">
              <a className="btn" href="#contact">Request a consultation</a>
              <a className="btn ghost" href="#services">View our services</a>
            </div>
            <div className="rows" aria-hidden="true">
              {rows.map((r, i) => <i key={i} style={{ height: r.h + "%", animationDelay: r.d + "s" }} />)}
            </div>
          </div>
        </div>

        <section id="about">
          <div className="wrap about">
            <div>
              <h2>About Future Farms</h2>
              <p>
                We help agricultural projects and enterprises move from plan to results. Our work covers
                everything from crop and livestock advice on the farm to surveys, evaluations and market
                linkages for large programmes.
              </p>
              <p>
                Replace this text with your own story, mission and vision. Tell visitors who you are, how
                long you have worked in agriculture, and where you operate.
              </p>
            </div>
            <div className="stats">
              <div className="stat"><b>9 service areas</b><span>Technical, business and research support under one team.</span></div>
              <div className="stat"><b>Field-tested methods</b><span>Climate-smart, market-oriented and farmer-centred.</span></div>
              <div className="stat"><b>Digital data collection</b><span>KoboToolbox, ODK and GIS field mapping.</span></div>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="wrap">
            <h2 className="sec-title">Our services</h2>
            <p className="sec-intro">Select a service area to see what we offer.</p>
            <Services />
          </div>
        </section>

        <section id="clients">
          <div className="wrap">
            <h2 className="sec-title">Who we work with</h2>
            <div className="serve">
              <div><h3>Farmers and cooperatives</h3><p>Advice, training and business support to raise yields and income.</p></div>
              <div><h3>NGOs and donors</h3><p>Baselines, evaluations, project design and MEAL for funded programmes.</p></div>
              <div><h3>Government and institutions</h3><p>Extension capacity building, surveys and programme supervision.</p></div>
              <div><h3>Agribusinesses</h3><p>Business plans, value chain development and buyer linkages.</p></div>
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
                <li><b>Office:</b> Your address, Malawi</li>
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
