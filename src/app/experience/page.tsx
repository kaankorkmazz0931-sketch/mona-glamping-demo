"use client";

import { motion } from "framer-motion";
import { Compass, Coffee, Film, Flame, Map, ArrowRight } from "lucide-react";
import Link from "next/link";
import BoutiqueImagePlaceholder from "@/components/BoutiqueImagePlaceholder";

const experiences = [
  {
    icon: Coffee,
    title: "Geleneksel Ege Serpme Kahvaltısı",
    subtitle: "Güne Taze ve Organik Lezzetlerle Başlayın",
    description: "Mona Glamping'de sabahlar, kuş cıvıltıları ve taze demlenmiş çay kokusuyla başlar. Kendi bahçemizden topladığımız taze nane ve domatesler, Seferihisar'ın meşhur keçi peyniri, ev yapımı zeytinyağı, yerel üreticilerden aldığımız organik ballar ve reçellerle süslediğimiz serpme kahvaltımızı zeytin ağaçları altında sunuyoruz.",
  },
  {
    icon: Flame,
    title: "Ateş Başında Sohbet & Yıldız İzleme",
    subtitle: "Akdeniz Akşamlarının Büyüsü",
    description: "Gün battıktan sonra bahçemizin merkezindeki geniş ortak ateş çukurumuz veya süitlerimizin özel ateş alanları yakılır. Çıtırdayan odun sesleri eşliğinde sıcak bitki çayınızı yudumlayabilir, Seferihisar'ın tertemiz gökyüzünde takım yıldızlarını izleyebilir ve dünyanın dört bir yanından gelen diğer gezginlerle keyifli hikayeler paylaşabilirsiniz.",
  },
  {
    icon: Film,
    title: "Ağaçlar Altında Açık Hava Sineması",
    subtitle: "Yıldızların Altında Nostaljik Film Keyfi",
    description: "Yaz ve bahar aylarında, haftanın belirli günlerinde zeytinlik alanımıza büyük projeksiyon perdesi kuruyoruz. Mindere kurulup patlamış mısırınız ve soğuk içeceğiniz eşliğinde, hafif esen rüzgarla birlikte klasikleşmiş sinema şaheserlerini açık havada izlemenin keyfini yaşayabilirsiniz.",
  },
];

const localGuide = [
  {
    title: "Teos Antik Kenti",
    dist: "Araçla 5 dk",
    desc: "Tarihi M.Ö. 1000'li yıllara uzanan, sanatçıların kenti olarak bilinen Dionysos Tapınağı'na ev sahipliği yapan kadim kent."
  },
  {
    title: "Sığacık Kalesi & Limanı",
    dist: "Araçla 3 dk / Yürüyerek 15 dk",
    desc: "Kanuni Sultan Süleyman döneminde inşa edilen surların içinde dar sokaklar, begonviller ve butik kafelerle süslü marin bölgesi."
  },
  {
    title: "Sığacık Yerel Pazarı",
    dist: "Pazar Günleri",
    desc: "Sadece yerel kadın üreticilerin kendi elleriyle hazırladığı baklavalar, sarmalar ve organik otların satıldığı ünlü üretici pazarı."
  },
  {
    title: "Akkum Plajı",
    dist: "Araçla 8 dk",
    desc: "Rüzgar sörfüne elverişli serin suları ve ince kumlu geniş sahili ile Seferihisar'ın en popüler ve temiz koylarından biri."
  }
];

export default function ExperiencePage() {
  return (
    <div className="relative">
      {/* Header Banner */}
      <section className="relative h-[40vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden bg-gradient-to-r from-forest via-forest-light to-earth-brown">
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
            Mona Ruhu
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide"
          >
            Doğa Deneyimleri & Aktivite
          </motion.h1>
        </div>
      </section>

      {/* Intro section */}
      <section className="py-20 max-w-4xl mx-auto text-center px-6">
        <div className="w-12 h-12 bg-forest/5 rounded-full flex items-center justify-center mx-auto mb-6">
          <Compass className="w-6 h-6 text-earth-brown animate-spin-slow" />
        </div>
        <h2 className="font-serif text-3xl md:text-4xl text-forest mb-6">Ege Doğa Hayatının Kalbinde</h2>
        <p className="text-forest/80 text-sm md:text-base leading-relaxed font-light">
          Mona Glamping'de amacımız sadece bir yatak sunmak değil; size zihninizi arındıracağınız, doğanın sadeliğiyle yeniden bağ kuracağınız ve sakin Akdeniz yaşam tarzını bizzat deneyimleyeceğiniz bir sığınak yaratmaktır.
        </p>
      </section>

      {/* Main Experiences list */}
      <section className="pb-24 max-w-7xl mx-auto px-6 md:px-12 space-y-24">
        {experiences.map((exp, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
            >
              {/* Text area */}
              <div className="w-full lg:w-1/2 flex flex-col">
                <div className="w-10 h-10 bg-forest text-beige-light rounded-full flex items-center justify-center mb-6">
                  <exp.icon className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-earth-brown font-semibold mb-2">
                  {exp.subtitle}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-forest mb-4 leading-snug">
                  {exp.title}
                </h3>
                <p className="text-forest/75 text-sm md:text-base leading-relaxed mb-6 font-light">
                  {exp.description}
                </p>
              </div>

              {/* Image Area */}
              <div className="w-full lg:w-1/2 relative h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
                <BoutiqueImagePlaceholder
                  className="w-full h-full"
                  label={exp.title}
                  aspectRatio="h-full"
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Local Attractions Section */}
      <section className="bg-beige-dark/20 py-24 border-t border-b border-forest/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-earth-brown font-semibold mb-3 block">
              Keşif Rehberi
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-forest mb-4">
              Seferihisar & Sığacık'ta Gezilecek Yerler
            </h2>
            <p className="text-forest/75 text-sm font-light">
              Mona'ya araçla veya yürüyerek çok kısa mesafede bulunan, Türkiye'nin ilk sakin şehri (Cittaslow) Seferihisar'ın en özel rotaları.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {localGuide.map((guide, i) => (
              <div
                key={i}
                className="bg-beige-light border border-forest/5 rounded-2xl p-6 shadow-sm hover:translate-y-[-4px] transition-transform duration-300 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="w-8 h-8 bg-forest/5 rounded-full flex items-center justify-center text-earth-brown">
                    <Map className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] bg-forest text-beige-light px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {guide.dist}
                  </span>
                </div>
                <h4 className="font-serif text-lg text-forest font-semibold mb-2">{guide.title}</h4>
                <p className="text-forest/75 text-xs leading-relaxed flex-grow font-light">{guide.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience CTA */}
      <section className="py-24 max-w-5xl mx-auto px-6 text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-forest mb-6">Mona Hikayesine Siz de Katılın</h2>
        <p className="text-forest/80 text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto font-light">
          Zeytin dallarının hışırtısı ve huzurlu Ege atmosferi eşliğinde, lüks glamping suitlerimizde yerinizi şimdiden ayırtın.
        </p>
        <Link
          href="/reservation"
          className="inline-flex items-center space-x-2 bg-forest text-beige-light hover:bg-forest-light transition-all px-8 py-3.5 rounded-full font-medium tracking-wide text-sm shadow-md"
        >
          <span>Müsaitlik Sorgula</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
