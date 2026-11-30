import { X } from 'lucide-react';
import { useEffect } from 'react';

export default function VideoLightboxModal({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-amber-500/50 bg-black shadow-2xl" onClick={e => e.stopPropagation()}>
        <button className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70" onClick={onClose}><X size={20} /></button>
        <div className="aspect-video w-full">
          <video src={src} controls autoPlay playsInline className="w-full h-full" />
        </div>
      </div>
    </div>
  );
}
