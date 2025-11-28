import React, { useState, useEffect } from 'react';
import { Camera, Layers, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  galleryData: GalleryItem[];
}

// Individual Card Component to handle internal slide state
const GalleryCard = ({ item, onImageClick }: { item: GalleryItem, onImageClick: (img: string) => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Swipe Logic
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Next Slide
      setCurrentIndex((prev) => (prev + 1) % item.images.length);
    }
    if (isRightSwipe) {
      // Prev Slide
      setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % item.images.length);
  };

  // Auto-slide effect (pauses if only 1 image)
  // Auto-slide effect removed as per request

  return (
    <div className="break-inside-avoid bg-white p-2 border-2 border-white shadow-neo-white hover:shadow-neo-pink transition-shadow duration-300 group rotate-1 hover:rotate-0">
      <div 
        className="relative overflow-hidden border-2 border-black bg-black min-h-[250px] touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Images */}
        {item.images.map((img, idx) => (
          <img 
            key={idx}
            src={img} 
            alt={item.caption} 
            className={`w-full h-64 object-cover transition-all duration-700 absolute inset-0 ${idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            onClick={() => onImageClick(img)}
          />
        ))}
        
        {/* Multi-image Indicator */}
        {item.images.length > 1 && (
          <div className="absolute top-2 right-2 z-20 bg-black/80 text-white text-[10px] font-bold px-2 py-1 flex items-center gap-1 border border-white/20 rounded-full">
            <Layers size={10} /> {currentIndex + 1}/{item.images.length}
          </div>
        )}

        {/* Progress Dots */}
        {item.images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 z-20 flex justify-center gap-1">
            {item.images.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === currentIndex ? 'bg-rez-pink' : 'bg-white/50'}`}
              />
            ))}
          </div>
        )}

        {/* Navigation Arrows (Desktop) */}
        {item.images.length > 1 && (
          <>
            <button 
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-black/50 text-white p-1 rounded-full hover:bg-rez-pink transition-colors opacity-0 group-hover:opacity-100 duration-300 hidden md:flex"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-black/50 text-white p-1 rounded-full hover:bg-rez-pink transition-colors opacity-0 group-hover:opacity-100 duration-300 hidden md:flex"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      
      <div className="pt-3 pb-1 px-2">
        <div className="flex justify-between items-center">
           <h3 className="font-bold text-black uppercase text-lg leading-none truncate w-2/3">{item.caption}</h3>
           <span className="text-[10px] font-black bg-black text-white px-2 py-1 uppercase">{item.category}</span>
        </div>
      </div>
    </div>
  );
};

const Gallery: React.FC<GalleryProps> = ({ galleryData }) => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const categories = ['All', ...Array.from(new Set(galleryData.map(item => item.category)))];

  const filteredImages = filter === 'All' 
    ? galleryData 
    : galleryData.filter(img => img.category === filter);

  return (
    <div className="max-w-[1200px] mx-auto py-12">
      <div className="text-center mb-16 relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-white"></div>
         <div className="inline-block bg-black px-8 relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic flex items-center justify-center gap-4 whitespace-nowrap">
               <Camera className="text-rez-purple shrink-0" size={32} strokeWidth={2.5} />
               Gallery View
            </h2>
         </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-8 py-3 font-bold uppercase border-2 border-white transition-all shadow-[4px_4px_0px_white] hover:-translate-y-1 ${
              filter === category
                ? 'bg-rez-pink text-white'
                : 'bg-black text-white hover:bg-gray-900'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredImages.length === 0 ? (
           <div className="col-span-full bg-black border-2 border-dashed border-gray-600 p-8 text-center text-gray-500 font-mono">
              // NO ALBUMS FOUND
           </div>
        ) : (
          filteredImages.map((item) => (
            <GalleryCard key={item.id} item={item} onImageClick={setSelectedImage} />
          ))
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-rez-pink transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={selectedImage} 
            alt="Full Screen" 
            className="max-w-full max-h-[90vh] object-contain border-2 border-white shadow-neo-white"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;