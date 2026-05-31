"use client";

import Link from "next/link";
import { ArrowRight, Compass, Heart, Wind, Star, Calendar, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { suites } from "@/data/suites";
import SuiteCard from "@/components/SuiteCard";
import BoutiqueImagePlaceholder from "@/components/BoutiqueImagePlaceholder";

const features = [
  {
    icon: Wind,
    title: "Lüks Glamping & Karavan",
    description: "Modern otel konforunu doğayla iç içe premium karavan suitlerimizde yaşayın.",
  },
  {
    icon: Compass,
    title: "Yavaş Yaşam (Slow Living)",
    description: "Zamanın yavaşladığı, zeytin ağaçları arasında huzurlu Akdeniz esintisi.",
  },
  {
    icon: Heart,
    title: "Romantik Kaçış Noktası",
    description: "Yıldızların altında şömine başı sohbetleri ve baş başa huzur dolu anlar.",
  },
];

const instagramHighlights = [
  { tag: "Karavan Yaşamı" },
  { tag: "Ortak Alanlar" },
  { tag: "A-Frame Süit" },
  { tag: "Bahçe Keyfi" },
  { tag: "Seferihisar Sunset" },
  { tag: "Ege Kahvaltısı" },
];

export default function Home() {
  return (
    <div className="relative">
      {/* 1. Fullscreen Cinematic Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest via-forest-light to-earth-brown">
        {/* Soft elegant overlay */}
        <div className="absolute inset-0 bg-charcoal/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-transparent to-beige-light" />
        
        {/* Background placeholder tag */}
        <span className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.2em] text-beige-dark/40 z-20">
          Gerçek Mona Glamping fotoğrafı ile değiştirilecek
        </span>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.35em] text-beige-dark bg-forest/30 backdrop-blur-sm px-4 py-1.5 rounded-full border border-beige-dark/10">
              Mona Glamping Caravan Suites
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight tracking-wide mb-6"
          >
            Luxury Nature Escape <br className="hidden md:inline" />
            <span className="text-beige-dark font-light italic">in Seferihisar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-lg text-beige-light/90 max-w-2xl font-light leading-relaxed mb-10"
          >
            Experience peaceful glamping, premium caravan suites, nature, and slow Mediterranean living in the heart of Seferihisar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 w-full sm:w-auto"
          >
            <Link
              href="/reservation"
              className="bg-beige-dark text-forest hover:bg-beige-light transition-all px-8 py-4 rounded-full font-medium tracking-wider uppercase text-xs md:text-sm shadow-lg flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Rezervasyon Yap</span>
            </Link>
            <Link
              href="/suites"
              className="border border-white/60 text-white hover:bg-white hover:text-forest transition-all px-8 py-4 rounded-full font-medium tracking-wider uppercase text-xs md:text-sm backdrop-blur-sm"
            >
              <span>Suiteleri İncele</span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-70 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest text-forest font-medium mb-2">Aşağı Kaydır</span>
          <div className="w-1.5 h-6 bg-forest rounded-full" />
        </div>
      </section>

      {/* 2. Philosophy & Welcome Section */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main Photo Placeholder */}
          <BoutiqueImagePlaceholder
            className="h-[480px] md:h-[580px] w-full rounded-2xl shadow-xl"
            label="Mona Slow Living Zeytinlik Yaşamı"
            aspectRatio="h-full"
          />
          {/* Floating badge */}
          <div className="absolute -top-6 -right-6 hidden sm:flex bg-forest text-beige-light p-6 rounded-2xl flex-col items-center justify-center shadow-lg border border-beige-dark/10 z-10">
            <span className="font-serif text-3xl font-bold">100%</span>
            <span className="text-[9px] uppercase tracking-wider text-olive-light font-medium mt-1">Huzur & Doğa</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-earth-brown font-semibold mb-3">
            Sakin Akdeniz Ruhu
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-forest mb-6 leading-tight">
            Zamanın Yavaşladığı <br />
            Bir Zeytinlik Masalı
          </h2>
          <p className="text-forest/80 text-sm md:text-base leading-relaxed mb-6">
            Mona Glamping Caravan Suites, Seferihisar’ın tarihi dokusu ve Ege rüzgarlarının buluştuğu Sığacık yolu üzerinde yer almaktadır. Yüzyıllık zeytin ağaçlarının çevrelediği bahçemizde, lüks slow living felsefesini butik konaklama konforuyla buluşturuyoruz.
          </p>
          <p className="text-forest/75 text-sm md:text-base leading-relaxed mb-8">
            Burada sabahları organik ve taze Ege kahvaltısının kokusuyla güne başlayabilir, gün boyu hamakta kitabınızı okuyabilir, akşamları ise yıldızların altında ateş başında keyif yapabilirsiniz. Kendinize zaman ayırmak ve doğanın ritmini yeniden keşfetmek için doğru yerdesiniz.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 border-t border-forest/5 pt-8">
            {features.map((feature, i) => (
              <div key={i} className="flex flex-col">
                <feature.icon className="w-6 h-6 text-earth-brown mb-3" />
                <h4 className="font-serif text-base text-forest font-semibold mb-1">{feature.title}</h4>
                <p className="text-forest/70 text-xs leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <Link
            href="/experience"
            className="flex items-center space-x-2 text-sm font-semibold tracking-wider uppercase text-earth-brown hover:text-forest transition-colors self-start group"
          >
            <span>Deneyimleri Keşfedin</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      {/* 3. Featured Suites Section */}
      <section className="bg-beige-dark/20 py-24 md:py-32 border-t border-b border-forest/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-earth-brown font-semibold mb-3 block">
              Butik Konaklama
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-forest mb-6">
              Benzersiz Karavan ve Glamping Suitlerimiz
            </h2>
            <p className="text-forest/75 text-sm md:text-base font-light">
              Doğadan ilham alan renkler ve minimalist İskandinav tasarımı ile her biri özel bahçeli, klimalı ve lüks detaylarla donatılmış karavan suitlerimizi inceleyin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {suites.slice(0, 3).map((suite, index) => (
              <SuiteCard key={suite.id} suite={suite} index={index} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/suites"
              className="inline-flex items-center space-x-2 bg-forest text-beige-light hover:bg-forest-light transition-all px-8 py-3.5 rounded-full font-medium tracking-wide text-sm shadow-md"
            >
              <span>Tüm Suitelerimizi İnceleyin</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Nature Experiences Section */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-earth-brown font-semibold mb-3">
              Ruhu Dinlendiren Aktiviteler
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-forest mb-6">
              Mona'da Slow Living Deneyimi
            </h2>
            <p className="text-forest/80 text-sm md:text-base leading-relaxed mb-6">
              Sıradan bir tatilden çok daha fazlası. Mona Glamping Caravan Suites'te geçirdiğiniz her anı anlamlı kılacak butik deneyimler tasarladık. Akdeniz slow living kültürünü hissedeceğiniz aktivitelerle ruhunuzu tazeleyin.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-2.5 h-2.5 bg-olive rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base text-forest font-semibold mb-1">Ege Serpme Kahvaltısı</h4>
                  <p className="text-forest/70 text-xs">Bahçemizden toplanan taze otlar, yerel zeytinler ve el yapımı reçellerle sunulan gurme kahvaltı.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2.5 h-2.5 bg-olive rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base text-forest font-semibold mb-1">Ateş Çukuru & Yıldız İzleme</h4>
                  <p className="text-forest/70 text-xs">Akşam serinliğinde şömine ve ateş başı sohbetleri eşliğinde samimi ve sıcak anlar.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2.5 h-2.5 bg-olive rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base text-forest font-semibold mb-1">Açık Hava Sinema Geceleri</h4>
                  <p className="text-forest/70 text-xs">Ağaçların arasına kurulan dev perdede, yıldızların altında nostaljik film keyfi.</p>
                </div>
              </div>
            </div>

            <Link
              href="/experience"
              className="inline-flex items-center space-x-2 text-sm font-semibold tracking-wider uppercase text-earth-brown hover:text-forest transition-colors group"
            >
              <span>Deneyim Detaylarını İncele</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <BoutiqueImagePlaceholder
                className="h-64 rounded-2xl shadow-md"
                label="Ege Serpme Kahvaltı"
                aspectRatio="h-full"
              />
              <BoutiqueImagePlaceholder
                className="h-44 rounded-2xl shadow-md"
                label="Mona Doğa Bahçesi"
                aspectRatio="h-full"
              />
            </div>
            <div className="space-y-4 pt-8">
              <BoutiqueImagePlaceholder
                className="h-44 rounded-2xl shadow-md"
                label="Boutique Karavan Bahçesi"
                aspectRatio="h-full"
              />
              <BoutiqueImagePlaceholder
                className="h-64 rounded-2xl shadow-md"
                label="Cozy Karavan İç Tasarım"
                aspectRatio="h-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Instagram Inspired Gallery Grid */}
      <section className="bg-beige-dark/10 py-24 md:py-32 border-t border-b border-forest/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-earth-brown font-semibold mb-3 block">
              @monaglamping
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-forest mb-6">
              Mona'da Yaşamdan Kareler
            </h2>
            <p className="text-forest/75 text-sm md:text-base font-light">
              Misafirlerimizin kadrajından ve huzurlu anlarımızdan derlenmiş Instagram ilhamlı dijital galerimiz.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {instagramHighlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative aspect-square rounded-xl overflow-hidden group shadow-sm"
              >
                <BoutiqueImagePlaceholder
                  className="w-full h-full"
                  label={item.tag}
                  aspectRatio="h-full"
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center space-x-2 text-sm font-semibold tracking-wider uppercase text-earth-brown hover:text-forest transition-all"
            >
              <span>Fotoğraf Galerisine Git</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-24 md:py-32 max-w-5xl mx-auto px-6 text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-earth-brown font-semibold mb-3 block">
          Misafir Yorumları
        </span>
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-forest mb-16">
          Mona Deneyimini Yaşayanlar Ne Diyor?
        </h2>

        <div className="relative">
          <div className="flex flex-col items-center">
            <div className="flex justify-center mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 text-earth-brown fill-earth-brown mx-0.5" />
              ))}
            </div>
            <blockquote className="font-serif text-xl md:text-2xl text-forest/90 leading-relaxed max-w-3xl mb-8 italic">
              "Kendi özel bahçemizin içerisinde yer alan karavanımız inanılmaz konforluydu. Yatakları çok rahat, içi tertemiz ve sıcacıktı. Sabah zeytin ağaçları altında yaptığımız o butik kahvaltı ise rüya gibiydi. Seferihisar'a her geldiğimizde tek rotamız artık Mona!"
            </blockquote>
            <cite className="not-italic">
              <span className="font-semibold text-forest text-sm uppercase tracking-widest block">Zeynep & Murat A.</span>
              <span className="text-xs text-forest/60 mt-1 block">Ruby Suite Misafiri (Mayıs 2026)</span>
            </cite>
          </div>
        </div>
      </section>

      {/* 7. Quick Reservation Call to Action Panel */}
      <section className="bg-forest text-beige-light py-20 px-6 md:px-12 text-center relative overflow-hidden">
        {/* Ambient Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-light via-forest to-earth-brown opacity-40" />
        
        {/* Placeholder watermark */}
        <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-widest text-beige-light/30 z-20">
          Gerçek Mona Glamping fotoğrafı ile değiştirilecek
        </span>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-beige-light mb-6">
            Kendinize Sakin Bir Zaman Hediye Edin
          </h2>
          <p className="text-beige-light/80 text-sm md:text-base leading-relaxed mb-10 max-w-xl font-light">
            Seferihisar Sığacık'ın zeytin bahçeleri içerisinde, lüks glamping karavanlarında doğayla uyum içinde dinlenme sırası sizde.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <Link
              href="/reservation"
              className="bg-beige-dark text-forest hover:bg-beige-light transition-all px-8 py-4 rounded-full font-medium tracking-wider uppercase text-xs shadow-md flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Hemen Rezervasyon Yap</span>
            </Link>
            <a
              href="tel:+905300000000"
              className="border border-beige-light/40 text-beige-light hover:bg-beige-light hover:text-forest transition-all px-8 py-4 rounded-full font-medium tracking-wider uppercase text-xs flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Bizi Arayın</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
