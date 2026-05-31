import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-beige-light pt-20 pb-8 border-t border-beige-dark/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* About Column */}
        <div className="flex flex-col space-y-6">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-3xl tracking-wide text-beige-light">
              MONA
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-olive-light font-light -mt-1">
              Glamping Suites
            </span>
          </Link>
          <p className="text-beige-light/70 text-sm leading-relaxed max-w-sm">
            Ege'nin incisi Seferihisar Sığacık'ta lüks karavan ve glamping suitlerimizle sakin, doğa dostu ve premium bir yavaş yaşam deneyimi sunuyoruz.
          </p>
          <div className="flex items-center space-x-4">
            <a
              href="https://instagram.com/monaglamping" // Replace with real url if possible
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-beige-light/10 rounded-full hover:bg-beige-light/15 transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5 text-olive-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com/monaglamping" // Replace with real url if possible
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-beige-light/10 rounded-full hover:bg-beige-light/15 transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5 text-olive-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div className="flex flex-col space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-beige-light">Hızlı Bağlantılar</h4>
          <nav className="flex flex-col space-y-3">
            <Link href="/" className="text-sm text-beige-light/75 hover:text-beige-light hover:underline underline-offset-4 transition-all">
              Ana Sayfa
            </Link>
            <Link href="/suites" className="text-sm text-beige-light/75 hover:text-beige-light hover:underline underline-offset-4 transition-all">
              Karavan Suitleri
            </Link>
            <Link href="/experience" className="text-sm text-beige-light/75 hover:text-beige-light hover:underline underline-offset-4 transition-all">
              Doğa Deneyimi
            </Link>
            <Link href="/gallery" className="text-sm text-beige-light/75 hover:text-beige-light hover:underline underline-offset-4 transition-all">
              Fotoğraf Galerisi
            </Link>
            <Link href="/reservation" className="text-sm text-beige-light/75 hover:text-beige-light hover:underline underline-offset-4 transition-all">
              Rezervasyon Yap
            </Link>
            <Link href="/contact" className="text-sm text-beige-light/75 hover:text-beige-light hover:underline underline-offset-4 transition-all">
              İletişim & Konum
            </Link>
          </nav>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-beige-light">İletişim Bilgileri</h4>
          <div className="flex flex-col space-y-4">
            <a
              href="tel:+905300000000"
              className="flex items-start space-x-3 text-sm text-beige-light/75 hover:text-beige-light transition-colors group"
            >
              <Phone className="w-5 h-5 text-olive-light mt-0.5 group-hover:scale-105 transition-transform" />
              <div>
                <p className="font-medium text-beige-light">Telefon & WhatsApp</p>
                <p className="text-beige-light/60 mt-0.5">+90 530 000 00 00</p>
              </div>
            </a>
            
            <a
              href="mailto:info@monaglamping.com"
              className="flex items-start space-x-3 text-sm text-beige-light/75 hover:text-beige-light transition-colors group"
            >
              <Mail className="w-5 h-5 text-olive-light mt-0.5 group-hover:scale-105 transition-transform" />
              <div>
                <p className="font-medium text-beige-light">E-posta</p>
                <p className="text-beige-light/60 mt-0.5">info@monaglamping.com</p>
              </div>
            </a>

            <div className="flex items-start space-x-3 text-sm text-beige-light/75">
              <MapPin className="w-5 h-5 text-olive-light mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-beige-light">Adres</p>
                <p className="text-beige-light/60 mt-0.5 leading-relaxed">
                  Camikebir, Sığacık Cd. No:164,<br />
                  Seferihisar / İzmir
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hours / Call to action */}
        <div className="flex flex-col space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-beige-light">Slow Living</h4>
          <p className="text-beige-light/70 text-sm leading-relaxed">
            Akdeniz rüzgarı, zeytin ağaçlarının gölgesi ve gökyüzündeki yıldızlar... Mona Glamping'de zaman yavaş akar.
          </p>
          <div className="pt-2">
            <Link
              href="/reservation"
              className="inline-block px-6 py-3 bg-beige-dark text-forest font-medium text-sm tracking-wider uppercase rounded-full hover:bg-beige-light hover:text-forest transition-colors shadow-md text-center w-full"
            >
              Hemen Rezervasyon Yap
            </Link>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-beige-dark/5 flex flex-col md:flex-row items-center justify-between text-xs text-beige-light/40">
        <p>© {currentYear} Mona Glamping Caravan Suites. Tüm Hakları Saklıdır.</p>
        <p className="mt-2 md:mt-0 font-light">
          Designed for a luxury nature escape in Seferihisar.
        </p>
      </div>
    </footer>
  );
}
