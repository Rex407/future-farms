import "./globals.css";
import { SiteContentProvider } from "../components/SiteContentProvider";

export const metadata = {
  title: "Future Farms | Agriculture Consultancy",
  description:
    "Practical agricultural advisory, research, agribusiness development, training and MEAL services across Malawi.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Source+Serif+4:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteContentProvider>{children}</SiteContentProvider>
      </body>
    </html>
  );
}
