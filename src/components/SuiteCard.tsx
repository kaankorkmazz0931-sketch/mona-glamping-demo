"use client";

import Link from "next/link";
import { Users, Maximize, Coffee, Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import BoutiqueImagePlaceholder from "./BoutiqueImagePlaceholder";

export interface Suite {
  id: string;
  name: string;
  type: string;
  description: string;
  capacity: number;
  size: string;
  amenities: string[];
  imageUrl: string;
  originalLabel: string;
  price: string;
}

interface SuiteCardProps {
  suite: Suite;
  index: number;
}

export default function SuiteCard({ suite, index }: SuiteCardProps) {
  // Pre-fill reservations via WhatsApp for a specific suite
  const messageText = `Merhaba, Mona Glamping Caravan Suites web sitenizden ${suite.name} (${suite.type}) hakkında bilgi almak ve rezervasyon yapmak istiyorum.`;
  const whatsappUrl = `https://wa.me/905300000000?text=${encodeURIComponent(messageText)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-beige-light border border-forest/5 rounded-2xl overflow-hidden luxury-shadow luxury-shadow-hover transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative h-72 md:h-80 w-full overflow-hidden group">
        <BoutiqueImagePlaceholder
          className="w-full h-full"
          label={`${suite.name} (${suite.type})`}
          aspectRatio="h-full"
        />

        {/* Floating badge for Suite Type */}
        <div className="absolute top-4 right-4 bg-forest text-beige-light px-4 py-1 rounded-full text-xs uppercase tracking-widest font-light z-10">
          {suite.type}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="font-serif text-2xl tracking-wide text-forest mb-2">
          {suite.name}
        </h3>
        
        <p className="text-forest/75 text-sm leading-relaxed mb-6 flex-grow">
          {suite.description}
        </p>

        {/* Specifications */}
        <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-forest/5 mb-6 text-xs text-forest/80">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-earth-brown" />
            <span>Kapasite: {suite.capacity} Kişi</span>
          </div>
          <div className="flex items-center space-x-2">
            <Maximize className="w-4 h-4 text-earth-brown" />
            <span>Genişlik: {suite.size}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Coffee className="w-4 h-4 text-earth-brown" />
            <span>Serpme Kahvaltı Dahil</span>
          </div>
          <div className="flex items-center space-x-2 font-medium">
            <span>Fiyat: <span className="text-earth-brown text-sm font-semibold">{suite.price}</span> / gecelik</span>
          </div>
        </div>

        {/* Amenities Icons/List */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-forest/90 mb-3">Süit Özellikleri</h4>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            {suite.amenities.map((amenity, i) => (
              <div key={i} className="flex items-center space-x-2 text-xs text-forest/70">
                <Check className="w-3.5 h-3.5 text-olive" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-auto pt-4">
          <Link
            href={{
              pathname: "/reservation",
              query: { suite: suite.id },
            }}
            className="flex items-center justify-center space-x-2 text-xs py-3 border border-forest/20 rounded-full font-medium hover:bg-beige-dark hover:text-forest transition-all"
          >
            <span>Rezervasyon Yap</span>
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 text-xs bg-forest text-beige-light rounded-full font-medium hover:bg-forest-light transition-all shadow-sm group"
          >
            <span>WhatsApp Detay</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
