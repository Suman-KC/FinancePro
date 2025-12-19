import SessionProviderWrapper from "./providers/SessionProviderWrapper";
import "./globals.css";
import NavbarWrapper from "./components/NavbarWrapper";
import Footer from "./components/footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">
        <SessionProviderWrapper>
          <NavbarWrapper />

          <main>{children}</main>

          <Footer />
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
