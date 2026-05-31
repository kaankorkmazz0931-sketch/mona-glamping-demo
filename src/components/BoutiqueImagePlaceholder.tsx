import { Image as ImageIcon } from "lucide-react";

interface PlaceholderProps {
  className?: string;
  label?: string;
  aspectRatio?: string;
}

export default function BoutiqueImagePlaceholder({
  className = "",
  label,
  aspectRatio = "aspect-video",
}: PlaceholderProps) {
  return (
    <div
      className={`relative bg-beige-dark/45 border border-forest/15 flex flex-col items-center justify-center p-6 text-center select-none ${aspectRatio} ${className}`}
    >
      {/* Delicate camera icon */}
      <ImageIcon className="w-7 h-7 text-earth-brown/40 mb-3" />
      
      {/* Optional contextual label */}
      {label && (
        <span className="font-serif text-sm text-forest/90 font-medium mb-1">
          {label}
        </span>
      )}
      
      {/* Required authentic label */}
      <span className="text-xs text-earth-brown font-semibold tracking-wide px-4">
        Gerçek Mona Glamping fotoğrafı ile değiştirilecek
      </span>

      {/* Decorative Mediterranean luxury corners */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-forest/20" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-forest/20" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-forest/20" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-forest/20" />
    </div>
  );
}
