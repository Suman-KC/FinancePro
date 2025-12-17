import SessionProviderWrapper from "./providers/SessionProviderWrapper";
import './globals.css';
import Navbar from './components/navbar';
import Footer from './components/footer';
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
 <html lang="en">
     <SessionProviderWrapper>
        <body className="bg-white text-slate-900 antialiased">
          <Navbar />
          <main>
            {children}
          </main>
          <Footer />
        </body>
    </SessionProviderWrapper> 
    </html>
  );
}
