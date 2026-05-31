"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar, Users, FileText, Send, Phone, User } from "lucide-react";
import { motion } from "framer-motion";

const suiteOptions = [
  { id: "ruby", name: "Ruby Caravan (Yakup Karavan)" },
  { id: "emerald", name: "Emerald Caravan (Zümrüt)" },
  { id: "sapphire", name: "Sapphire A-Frame (Safir)" },
  { id: "citrine", name: "Citrine Caravan (Sitrin)" },
  { id: "general", name: "Genel Danışma / Belirsiz" },
];

function FormContent() {
  const searchParams = useSearchParams();
  const initialSuite = searchParams.get("suite") || "general";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    suiteType: initialSuite,
    checkIn: "",
    checkOut: "",
    guests: "2",
    note: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const suiteParam = searchParams.get("suite");
    if (suiteParam && suiteOptions.some((s) => s.id === suiteParam)) {
      setFormData((prev) => ({ ...prev, suiteType: suiteParam }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Adınız ve soyadınız gereklidir.";
    if (!formData.phone.trim()) tempErrors.phone = "Telefon numaranız gereklidir.";
    if (!formData.checkIn) tempErrors.checkIn = "Giriş tarihi gereklidir.";
    if (!formData.checkOut) tempErrors.checkOut = "Çıkış tarihi gereklidir.";
    
    // Check if checkout is after checkin
    if (formData.checkIn && formData.checkOut) {
      const inDate = new Date(formData.checkIn);
      const outDate = new Date(formData.checkOut);
      if (outDate <= inDate) {
        tempErrors.checkOut = "Çıkış tarihi giriş tarihinden sonra olmalıdır.";
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedSuite = suiteOptions.find(s => s.id === formData.suiteType)?.name || formData.suiteType;

    // Format the WhatsApp message
    const message = `*Yeni Rezervasyon Talebi - Mona Glamping*\n\n` +
      `👤 *Misafir:* ${formData.name}\n` +
      `📞 *Telefon:* ${formData.phone}\n` +
      `🏕️ *Süit Seçimi:* ${selectedSuite}\n` +
      `📅 *Giriş Tarihi:* ${formData.checkIn}\n` +
      `📅 *Çıkış Tarihi:* ${formData.checkOut}\n` +
      `👥 *Kişi Sayısı:* ${formData.guests} Kişi\n` +
      `📝 *Özel Not:* ${formData.note || "Yok"}\n\n` +
      `_Web sitesi üzerinden gönderilmiştir._`;

    // WhatsApp Click to Chat URL (use real official number, e.g. +90 530 000 00 00)
    const whatsappNumber = "905300000000";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Redirect to WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="bg-beige-light border border-forest/10 rounded-3xl p-6 md:p-10 luxury-shadow max-w-2xl mx-auto"
    >
      <h3 className="font-serif text-3xl text-forest tracking-wide mb-2 text-center">Rezervasyon Formu</h3>
      <p className="text-forest/75 text-sm text-center mb-8 max-w-md mx-auto">
        Tercihlerinizi girerek anında WhatsApp üzerinden müsaitlik sorgulayabilir ve yerinizi ayırtabilirsiniz.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Name Input */}
        <div className="flex flex-col">
          <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-earth-brown" />
            Ad Soyad
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Kaan Yılmaz"
            className={`w-full px-4 py-3 bg-beige-dark/30 rounded-xl border ${
              errors.name ? "border-red-500 focus:outline-red-500" : "border-forest/10 focus:outline-forest"
            } text-forest text-sm transition-all`}
          />
          {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name}</span>}
        </div>

        {/* Phone Input */}
        <div className="flex flex-col">
          <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-earth-brown" />
            Telefon Numarası
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="0530 000 0000"
            className={`w-full px-4 py-3 bg-beige-dark/30 rounded-xl border ${
              errors.phone ? "border-red-500 focus:outline-red-500" : "border-forest/10 focus:outline-forest"
            } text-forest text-sm transition-all`}
          />
          {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone}</span>}
        </div>
      </div>

      {/* Suite Selection */}
      <div className="flex flex-col mb-6">
        <label htmlFor="suiteType" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-earth-brown" />
          Konaklanacak Süit
        </label>
        <select
          id="suiteType"
          name="suiteType"
          value={formData.suiteType}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-beige-dark/30 rounded-xl border border-forest/10 focus:outline-forest text-forest text-sm transition-all appearance-none cursor-pointer"
        >
          {suiteOptions.map((option) => (
            <option key={option.id} value={option.id} className="text-forest bg-beige-light">
              {option.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Check In Date */}
        <div className="flex flex-col">
          <label htmlFor="checkIn" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-earth-brown" />
            Giriş Tarihi
          </label>
          <input
            type="date"
            id="checkIn"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-beige-dark/30 rounded-xl border ${
              errors.checkIn ? "border-red-500" : "border-forest/10 focus:outline-forest"
            } text-forest text-sm transition-all`}
          />
          {errors.checkIn && <span className="text-red-500 text-xs mt-1">{errors.checkIn}</span>}
        </div>

        {/* Check Out Date */}
        <div className="flex flex-col">
          <label htmlFor="checkOut" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-earth-brown" />
            Çıkış Tarihi
          </label>
          <input
            type="date"
            id="checkOut"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-beige-dark/30 rounded-xl border ${
              errors.checkOut ? "border-red-500" : "border-forest/10 focus:outline-forest"
            } text-forest text-sm transition-all`}
          />
          {errors.checkOut && <span className="text-red-500 text-xs mt-1">{errors.checkOut}</span>}
        </div>
      </div>

      {/* Guest Count */}
      <div className="flex flex-col mb-6">
        <label htmlFor="guests" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-earth-brown" />
          Kişi Sayısı
        </label>
        <select
          id="guests"
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-beige-dark/30 rounded-xl border border-forest/10 focus:outline-forest text-forest text-sm transition-all cursor-pointer"
        >
          <option value="1">1 Misafir</option>
          <option value="2">2 Misafir</option>
          <option value="3">3 Misafir</option>
          <option value="4">4+ Misafir</option>
        </select>
      </div>

      {/* Special Note */}
      <div className="flex flex-col mb-8">
        <label htmlFor="note" className="text-xs font-semibold uppercase tracking-wider text-forest/80 mb-2 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-earth-brown" />
          Özel Notlar (Opsiyonel)
        </label>
        <textarea
          id="note"
          name="note"
          value={formData.note}
          onChange={handleChange}
          rows={3}
          placeholder="Evlilik yıldönümü, diyet hassasiyetleri, ekstra yatak talebi vb."
          className="w-full px-4 py-3 bg-beige-dark/30 rounded-xl border border-forest/10 focus:outline-forest text-forest text-sm transition-all resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-4 bg-forest text-beige-light font-medium tracking-wider uppercase rounded-xl hover:bg-forest-light transition-all shadow-md flex items-center justify-center space-x-2.5 group cursor-pointer"
      >
        <span>Rezervasyonu WhatsApp ile Tamamla</span>
        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </button>

      <p className="text-[10px] text-center text-forest/60 mt-4 leading-relaxed">
        *Gönder butonuna bastığınızda, bilgileriniz otomatik olarak düzenlenecek ve resmi rezervasyon WhatsApp hattımıza yönlendirileceksiniz.
      </p>
    </motion.form>
  );
}

export default function ReservationForm() {
  return (
    <Suspense fallback={
      <div className="bg-beige-light border border-forest/10 rounded-3xl p-6 md:p-10 luxury-shadow max-w-2xl mx-auto text-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-forest mx-auto mb-4"></div>
        <p className="text-forest/75 text-sm">Rezervasyon formu yükleniyor...</p>
      </div>
    }>
      <FormContent />
    </Suspense>
  );
}
