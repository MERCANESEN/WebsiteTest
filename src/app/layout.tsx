import type { Metadata } from "next";
import "./globals.css";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "DailyFitAI — Yapay Zeka Destekli Sağlık ve Kalori Takibi",
  description: "DailyFitAI ile fotoğraftan kalori & makro analizi, hedef takibi ve hatırlatmalar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur">
          <div className="container h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <div className="relative flex items-center justify-center">
                <img 
                  src="/images/Ellipse 7.png" 
                  alt="" 
                  className="h-12 w-12 absolute -z-10"
                />
                <img 
                  src="/images/Ellipse 6.png" 
                  alt="" 
                  className="h-10 w-10 absolute -z-5 -top-2 right-21"
                />
                <img 
                  src="/images/logo.png" 
                  alt="DailyFitAI Logo" 
                  className="h-8 w-auto relative z-10 left-1 -top-1"
                />
              </div>

            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
              <a href="#screens" className="hover:text-white">Görseller</a>
              <a href="#about" className="hover:text-white">Özellikler</a>
              <a href="#download" className="hover:text-white">İndir</a>
              <a href="#contact" className="hover:text-white">İletişim</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
