import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function PhotoLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || item.photo.alt}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close photograph"
      >
        <X size={20} />
      </button>
      <img
        src={item.photo.src}
        alt={item.photo.alt}
        className="lightbox__img"
        onClick={(e) => e.stopPropagation()}
      />
      {item.caption && <p className="lightbox__caption">&ldquo;{item.caption}&rdquo;</p>}
    </div>
  );
}
