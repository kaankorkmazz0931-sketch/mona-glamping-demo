"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X } from "lucide-react";
import BoutiqueImagePlaceholder from "@/components/BoutiqueImagePlaceholder";

interface GalleryItem {
  id: number;
  category: "suites" | "nature" | "living";
  title: string;
  temsili: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "suites",
    title: "Ruby Caravan Dış Görünüm",
    temsili: "Ruby Karavanı Dış Alan",
  },
  {
    id: 2,
    category: "suites",
    title: "Emerald Tiny House İç Detay",
    temsili: "Zümrüt Tiny House Oda İçi",
  },
  {
    id: 3,
    category: "nature",
    title: "Zeytinlik & Ortak Bahçe",
    temsili: "Genel Bahçe & Zeytinlik Alanı",
  },
  {
    id: 4,
    category: "living",
    title: "Mona Ege Kahvaltısı",
    temsili: "Serpme Kahvaltı Sunumu",
  },
  {
    id: 5,
    category: "suites",
    title: "Sapphire A-Frame Cephe",
    temsili: "Safir A-Frame Ön Cephe",
  },
  {
    id: 6,
    category: "nature",
    title: "Gün Batımında Hamak Keyfi",
    temsili: "Bahçe Dinlenme Alanı",
  },
  {
    id: 7,
    category: "living",
    title: "Açık Hava Sinema Alanı",
    temsili: "Nostaljik Sinema Bahçesi",
  },
  {
    id: 8,
    category: "nature",
    title: "Kamp Ateşi & Sohbet Köşesi",
    temsili: "Ateş Çukuru Ortak Alanı",
  },
  {
    id: 9,
    category: "suites",
    title: "Citrine Caravan Yatak Odası",
    temsili: "Sitrin Karavan Yatak Odası",
  },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | "suites" | "nature" | "living">("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = filter === "all" ? galleryItems : galleryItems.filter(item => item.category === filter);

  return (
    <div className="relative min-h-screen">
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
            Mona Anları
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide"
          >
            Fotoğraf Galerisi
          </motion.h1>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-forest mb-4">Mona'da Yaşamı İzleyin</h2>
          <p className="text-forest/75 text-sm md:text-base font-light">
            Butik tesisimizden ve Sığacık’ın huzurlu doğasından süzülen kareler. Fotoğraflara tıklayarak büyütebilirsiniz.
          </p>
        </div>

        {/* Categories Tab list */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
          {[
            { id: "all", label: "Tüm Fotoğraflar" },
            { id: "suites", label: "Suitler & Karavanlar" },
            { id: "nature", label: "Doğa & Veranda" },
            { id: "living", label: "Slow Living & Yaşam" },
          ].map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border ${
                  isActive
                    ? "bg-forest text-beige-light border-forest shadow-md"
                    : "bg-beige-light text-forest/75 border-forest/15 hover:border-forest/40 hover:text-forest"
                } cursor-pointer`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-square rounded-2xl overflow-hidden group shadow-sm bg-forest/5 cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <BoutiqueImagePlaceholder
                  className="w-full h-full"
                  label={item.title}
                  aspectRatio="h-full"
                />
                
                {/* Hover eye icon zoom effect */}
                <div className="absolute inset-0 bg-charcoal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="w-10 h-10 bg-beige-light/90 rounded-full flex items-center justify-center shadow-md">
                    <Eye className="w-5 h-5 text-forest" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Photo details popup modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-4 backdrop-blur-sm"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-6 right-6 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus:outline-none"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="max-w-3xl w-full overflow-hidden rounded-2xl relative bg-beige-light border border-forest/10 flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative bg-forest/5 flex items-center justify-center py-12 px-6">
                  <BoutiqueImagePlaceholder
                    className="w-full h-72 md:h-96 rounded-xl"
                    label={selectedImage.title}
                    aspectRatio="h-full"
                  />
                </div>
                <div className="p-6 md:p-8 bg-beige-light flex flex-col justify-center border-t border-forest/5">
                  <span className="text-xs uppercase tracking-widest text-earth-brown font-semibold mb-1">
                    {selectedImage.category === "suites" ? "Karavan & Süit" : selectedImage.category === "nature" ? "Doğa & Bahçe" : "Slow Living / Yaşam"}
                  </span>
                  <h3 className="font-serif text-2xl text-forest tracking-wide">
                    {selectedImage.title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
