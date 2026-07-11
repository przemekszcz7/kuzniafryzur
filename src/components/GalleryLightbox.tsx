import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../data';

interface GalleryLightboxProps {
  items: GalleryItem[];
  selectedIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export default function GalleryLightbox({ items, selectedIndex, onClose, onSelectIndex }: GalleryLightboxProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  if (selectedIndex === null) return null;

  const handleNext = () => {
    onSelectIndex((selectedIndex + 1) % items.length);
  };

  const handlePrev = () => {
    onSelectIndex((selectedIndex - 1 + items.length) % items.length);
  };

  const currentItem = items[selectedIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
        {/* Dark overlay backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/95 backdrop-blur-md"
        />

        {/* Modal content wrapping */}
        <div className="relative z-10 w-full max-w-5xl flex-grow flex flex-col items-center justify-center p-2">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 rounded-full p-2 bg-neutral-900/80 text-white/80 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
            id="close-lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Previous image click zone/button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 z-20 p-3 rounded-full bg-neutral-900/50 text-white/80 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Next image click zone/button */}
          <button
            onClick={handleNext}
            className="absolute right-4 z-20 p-3 rounded-full bg-neutral-900/50 text-white/80 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Interactive central photo image */}
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="flex flex-col items-center justify-center max-h-[75vh]"
          >
            <img
              src={currentItem.url}
              alt={currentItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] max-w-full rounded-xl object-contain shadow-2xl border border-neutral-800/20"
            />
          </motion.div>

          {/* Title and metadata bar */}
          <motion.div
            key={`meta-${currentItem.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center text-white max-w-lg px-4"
          >
            <span className="text-[10px] uppercase tracking-widest font-semibold text-rose-gold">
              Kuźnia Fryzur Angela • Realizacja
            </span>
            <div className="text-[10px] text-neutral-500 font-mono mt-2">
              Zdjęcie {selectedIndex + 1} z {items.length}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
