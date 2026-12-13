import Header from "./Header";

export default function SiteShell({ children }) {
  return (
    <>
      <Header />
      <main id="top">{children}</main>
      <footer>
        <div className="wrap">
          <span>&copy; {new Date().getFullYear()} Future Farms Agriculture Consultancy</span>
          <span>Malawi</span>
        </div>
      </footer>
      <a className="wa" href="https://wa.me/265000000000" target="_blank" rel="noopener noreferrer">
        WhatsApp us
      </a>
    </>
  );
}
