"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageSquare, ExternalLink } from "lucide-react";

export default function ContactPage() {
  const address = "Camikebir, Sığacık Cd. No:164, Seferihisar / İzmir";
  const phone = "+90 530 000 00 00";
  const email = "info@monaglamping.com";
  
  // Directions Link
  const directionsUrl = "https://maps.app.goo.gl/tB3aCenwTidBvHwQ6"; // Replace with real maps short link if needed

  return (
    <div className="relative">
      {/* Header Banner */}
      <section className="relative h-[35vh] min-h-[250px] w-full flex items-center justify-center overflow-hidden bg-gradient-to-r from-forest via-forest-light to-earth-brown">
        <div className="absolute inset-0 bg-charcoal/30 mix-blend-multiply" />
        {/* Placeholder tag */}
        <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-widest text-beige-dark/40 z-20">
          Gerçek Mona Glamping fotoğrafı ile değiştirilecek
        </span>
        <div className="relative z-10 text-center text-white px-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] text-beige-dark font-medium mb-3 block"
          >
            Bize Ulaşın
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide"
          >
            İletişim & Konum
          </motion.h1>
        </div>
      </section>

      {/* Main Info Columns */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Info cards column */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-earth-brown font-semibold mb-3 block">Ulaşım ve Detaylar</span>
              <h2 className="font-serif text-3xl md:text-4xl text-forest leading-tight mb-6">
                Sizi Zeytin Ağaçlarının Altında Bekliyoruz
              </h2>
              <p className="text-forest/75 text-sm leading-relaxed font-light">
                Mona Glamping, İzmir Seferihisar’da, Sığacık Kalesi ve limanına giden ana cadde üzerinde yer almaktadır. Hem merkezî noktalara son derece yakın hem de doğanın içinde, gürültüden izole bir konumdadır.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Call Card */}
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="bg-beige-dark/20 border border-forest/5 p-6 rounded-2xl flex flex-col hover:bg-beige-dark/30 transition-all group"
              >
                <div className="w-10 h-10 bg-forest text-beige-light rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">Telefon ile Ara</h4>
                <p className="text-forest/65 text-xs mb-3">Hızlı rezervasyon ve bilgi</p>
                <span className="text-xs font-semibold text-earth-brown mt-auto">{phone}</span>
              </a>

              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/905300000000`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-beige-dark/20 border border-forest/5 p-6 rounded-2xl flex flex-col hover:bg-beige-dark/30 transition-all group"
              >
                <div className="w-10 h-10 bg-forest text-beige-light rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">WhatsApp Hattı</h4>
                <p className="text-forest/65 text-xs mb-3">Müsaitlik ve fiyat bilgisi</p>
                <span className="text-xs font-semibold text-earth-brown mt-auto">WhatsApp Mesaj Gönder</span>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${email}`}
                className="bg-beige-dark/20 border border-forest/5 p-6 rounded-2xl flex flex-col hover:bg-beige-dark/30 transition-all group"
              >
                <div className="w-10 h-10 bg-forest text-beige-light rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">E-posta Gönder</h4>
                <p className="text-forest/65 text-xs mb-3">Kurumsal ve genel konular</p>
                <span className="text-xs font-semibold text-earth-brown mt-auto">{email}</span>
              </a>

              {/* Work Hours Card */}
              <div className="bg-beige-dark/20 border border-forest/5 p-6 rounded-2xl flex flex-col">
                <div className="w-10 h-10 bg-forest text-beige-light rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">Çalışma Saatleri</h4>
                <p className="text-forest/65 text-xs mb-3">Resepsiyon & İletişim</p>
                <span className="text-xs font-semibold text-earth-brown mt-auto">09:00 - 22:00</span>
              </div>
            </div>

            <div className="flex gap-4 items-start bg-forest text-beige-light p-6 rounded-2xl border border-beige-dark/10 shadow-md">
              <MapPin className="w-6 h-6 text-olive-light flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-base font-semibold mb-1 text-beige-light">Açık Adresimiz</h4>
                <p className="text-beige-light/80 text-xs leading-relaxed mb-3">
                  {address}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-olive-light hover:text-white transition-colors"
                >
                  <span>Google Haritalarda Aç</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Google Maps Section */}
          <div className="lg:col-span-7 h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-lg border border-forest/10 bg-forest/5 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3135.3435165913936!2d26.840742111818294!3d38.20188618779958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14be8dcfc98ad067%3A0xe54d3cd2f2679c53!2sMona%20Glamping%20Caravan%20Suites!5e0!3m2!1str!2str!4v1717148111111!5m2!1str!2str"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mona Glamping Google Maps Konumu"
              className="w-full h-full"
            />
            {/* Elegant label required by prompt */}
            <div className="absolute bottom-4 left-4 bg-beige-light/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-forest/10 shadow-sm text-xs font-medium text-forest uppercase tracking-wider">
              Mona Glamping Caravan Suites Resmi Harita Konumu
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
