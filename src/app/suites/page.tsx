"use client";

import { suites } from "@/data/suites";
import SuiteCard from "@/components/SuiteCard";
import { Coffee, ShieldCheck, Heart, Sparkles, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function SuitesPage() {
  return (
    <div className="relative">
      {/* 1. Header Banner */}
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
            Lüks ve Yavaş Yaşam
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide"
          >
            Lüks Karavan & Tiny Suitlerimiz
          </motion.h1>
        </div>
      </section>

      {/* 2. Suites Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-forest mb-4">
            Doğanın Kalbinde Konforlu Bir Konaklama
          </h2>
          <p className="text-forest/75 text-sm md:text-base font-light leading-relaxed">
            Mona Glamping bünyesinde yer alan her bir süitimiz, misafirlerimize yüksek hijyen standartlarında, doğayla temas halinde ve tam bağımsız bir yaşam alanı sunmak üzere özenle dizayn edilmiştir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {suites.map((suite, index) => (
            <SuiteCard key={suite.id} suite={suite} index={index} />
          ))}
        </div>

        {/* 3. Standards and Amenities Block */}
        <div className="bg-beige-dark/20 border border-forest/5 rounded-3xl p-8 md:p-12 mb-20">
          <h3 className="font-serif text-2xl md:text-3xl text-forest mb-8 text-center">Konaklama Standartlarımız</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-forest/5 rounded-full flex items-center justify-center mb-4">
                <Coffee className="w-6 h-6 text-earth-brown" />
              </div>
              <h4 className="font-serif text-base text-forest font-semibold mb-2">Ege Serpme Kahvaltısı</h4>
              <p className="text-forest/70 text-xs leading-relaxed">Yerel sızma zeytinyağı, el yapımı zeytinler ve köy fırınından taze ekmeklerle hazırlanan zengin serpme kahvaltı fiyata dahildir.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-forest/5 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-earth-brown" />
              </div>
              <h4 className="font-serif text-base text-forest font-semibold mb-2">Yüksek Hijyen</h4>
              <p className="text-forest/70 text-xs leading-relaxed">Tüm çarşaf, havlu ve ortak kullanım eşyaları her misafir sonrası dezenfekte edilerek özel paketlenmiş olarak sunulur.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-forest/5 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-earth-brown" />
              </div>
              <h4 className="font-serif text-base text-forest font-semibold mb-2">Boutique Detaylar</h4>
              <p className="text-forest/70 text-xs leading-relaxed">Özel üretim pamuklu nevresimler, lüks banyo kozmetikleri, çay ve kahve ikramları ile her an kendinizi özel hissedeceksiniz.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-forest/5 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-earth-brown" />
              </div>
              <h4 className="font-serif text-base text-forest font-semibold mb-2">Giriş ve Çıkış Saatleri</h4>
              <p className="text-forest/70 text-xs leading-relaxed">Odalara giriş saati en erken 14:00, çıkış saati ise en geç 12:00'dir. Çanta depolama servisimiz mevcuttur.</p>
            </div>
          </div>
        </div>

        {/* 4. Frequently Asked Questions (FAQ) Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl md:text-3xl text-forest text-center mb-10">Konaklama Hakkında Merak Edilenler</h3>
          <div className="space-y-6">
            <div className="bg-beige-light border border-forest/5 rounded-2xl p-6">
              <h4 className="font-serif text-base text-forest font-semibold flex items-center gap-2 mb-2">
                <HelpCircle className="w-5 h-5 text-earth-brown flex-shrink-0" />
                Karavanlarda ısıtma ve soğutma var mı?
              </h4>
              <p className="text-forest/75 text-sm leading-relaxed pl-7">
                Evet, tüm karavanlarımızda ve tiny house'larımızda hem yaz sıcakları için güçlü klimalar hem de kış ayları için şömine tipi ısıtıcılar veya gelişmiş ısı pompası sistemleri bulunmaktadır.
              </p>
            </div>

            <div className="bg-beige-light border border-forest/5 rounded-2xl p-6">
              <h4 className="font-serif text-base text-forest font-semibold flex items-center gap-2 mb-2">
                <HelpCircle className="w-5 h-5 text-earth-brown flex-shrink-0" />
                Evcil hayvan kabul ediyor musunuz?
              </h4>
              <p className="text-forest/75 text-sm leading-relaxed pl-7">
                Doğa dostu tesisimizde evcil dostlarımızı çok seviyoruz! Belirli karavan suitlerimizde evcil hayvan konaklamasına izin verilmektedir. Lütfen rezervasyon öncesi bize bilgi veriniz.
              </p>
            </div>

            <div className="bg-beige-light border border-forest/5 rounded-2xl p-6">
              <h4 className="font-serif text-base text-forest font-semibold flex items-center gap-2 mb-2">
                <HelpCircle className="w-5 h-5 text-earth-brown flex-shrink-0" />
                Sığacık merkezine ve plajlara uzaklık nedir?
              </h4>
              <p className="text-forest/75 text-sm leading-relaxed pl-7">
                Tesisimiz, Sığacık Kalesi ve limanına yürüyerek yaklaşık 15-20 dakika, araçla ise 3-4 dakika mesafededir. Akkum Plajı ve diğer ünlü plajlara araçla 8-10 dakikada ulaşabilirsiniz.
              </p>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
