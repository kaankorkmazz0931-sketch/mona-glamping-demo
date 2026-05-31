"use client";

import { motion } from "framer-motion";
import ReservationForm from "@/components/ReservationForm";
import { MessageSquare, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function ReservationPage() {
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
            Huzura Açılan Kapı
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide"
          >
            Rezervasyon Talebi
          </motion.h1>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Informative Side Banner */}
        <div className="lg:col-span-5 flex flex-col space-y-8 lg:sticky lg:top-32">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-earth-brown font-semibold mb-3 block">Boutique Rezervasyon</span>
            <h2 className="font-serif text-3xl md:text-4xl text-forest leading-tight mb-6">
              Mona Ruhunu Keşfetmek İçin İlk Adımı Atın
            </h2>
            <p className="text-forest/75 text-sm md:text-base leading-relaxed font-light">
              Bizim için her misafirimiz özeldir. Sıradan, ruhsuz otel otomasyonları yerine, rezervasyon sürecimizi birebir iletişim odaklı tasarladık. Formu doldurduğunuzda size özel bir WhatsApp mesajı hazırlanır ve doğrudan ekip arkadaşımıza yönlendirilirsiniz.
            </p>
          </div>

          <div className="space-y-6 border-t border-forest/10 pt-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-forest/5 rounded-full flex items-center justify-center text-earth-brown flex-shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">Anında Canlı Destek</h4>
                <p className="text-forest/70 text-xs leading-relaxed">WhatsApp üzerinden müsaitlik durumunu saniyeler içerisinde teyit eder, sorularınızı doğrudan yanıtlarız.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-forest/5 rounded-full flex items-center justify-center text-earth-brown flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">Kişiselleştirilmiş Detaylar</h4>
                <p className="text-forest/70 text-xs leading-relaxed">Özel günleriniz, sürpriz hazırlıklar veya kahvaltı tercihleriniz gibi detayları doğrudan bizimle planlayabilirsiniz.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-forest/5 rounded-full flex items-center justify-center text-earth-brown flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base text-forest font-semibold mb-1">Güvenli Ödeme & Rezervasyon</h4>
                <p className="text-forest/70 text-xs leading-relaxed">Müsaitlik onaylandıktan sonra yasal faturalı ön ödeme/havale bilgilerini sizinle paylaşarak rezervasyonu kesinleştiririz.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-7">
          <ReservationForm />
        </div>

      </section>
    </div>
  );
}
