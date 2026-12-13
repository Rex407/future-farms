import Link from "next/link";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "About Future Farms | Agriculture Consultancy",
  description: "Learn about Future Farms and our practical, field-led approach to agricultural development.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="detail-hero about-hero">
        <div className="wrap detail-hero-grid">
          <div>
            <p className="eyebrow"><span /> About Future Farms</p>
            <h1>Better agriculture starts with understanding the people behind it.</h1>
            <p className="detail-lede">We work with farmers, cooperatives, businesses and development partners to turn agricultural knowledge into practical progress.</p>
            <Link className="btn" href="/contact">Talk with our team <span aria-hidden="true">→</span></Link>
          </div>
          <img src="/farmers.jpg" alt="Hands tending a young seedling in the soil" />
        </div>
      </section>
      <section className="detail-content about-detail">
        <div className="wrap">
          <p className="section-kicker">Our approach</p>
          <h2>Local understanding. Practical expertise. Shared progress.</h2>
          <p className="about-detail-lede">Future Farms is an agriculture consultancy supporting farmers, cooperatives, businesses, NGOs and government programmes with advisory, research, training and project delivery.</p>
          <div className="about-detail-cards">
            <article><span>01</span><h3>Grounded in context</h3><p>We start by listening and understanding the people, places and priorities involved.</p></article>
            <article><span>02</span><h3>Focused on what works</h3><p>We translate technical knowledge and evidence into clear, workable recommendations.</p></article>
            <article><span>03</span><h3>Designed to strengthen</h3><p>We support lasting capability, stronger organisations and resilient agricultural systems.</p></article>
          </div>
          <div className="about-link-row">
            <span>Explore how we can support your work</span>
            <Link href="/advisory">Our advisory services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
