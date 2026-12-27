import Header from "./Header";
import SiteChrome from "./SiteChrome";

export default function SiteShell({ children }) {
  return (
    <>
      <Header />
      <main id="top">{children}</main>
      <SiteChrome />
    </>
  );
}
