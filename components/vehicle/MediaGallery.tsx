"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  Play,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";
import { Vehicle } from "@/types/vehicle";

interface MediaGalleryProps {
  vehicle: Vehicle;
}

export default function MediaGallery({ vehicle }: MediaGalleryProps) {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Exterior",
    "Interior",
    "Damage",
    "Engine",
  ];

  const images = vehicle.media?.images || [];
  const videos = vehicle.media?.videos || [];

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const allMedia = [
    ...filteredImages.map((img) => ({ ...img, type: "image" as const })),
    ...videos.map((video) => ({
      ...video,
      type: "video" as const,
      description: video.type || 'Video',
    })),
  ];

  const selectedMedia = allMedia[selectedMediaIndex];

  const handlePrevious = () => {
    setSelectedMediaIndex((prev) =>
      prev === 0 ? allMedia.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setSelectedMediaIndex((prev) =>
      prev === allMedia.length - 1 ? 0 : prev + 1,
    );
  };

  if (!vehicle.media) {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 font-sans">
            <h2 className="text-xl font-black text-[#333333] mb-4 uppercase tracking-tight">Media Gallery</h2>
            <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">No media available for this lot.</p>
        </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 font-sans"
    >
      <div className="bg-white rounded-xl shadow-lg p-8 border border-neutral-grey">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-[#333333] flex items-center gap-3 uppercase tracking-tighter">
            <ImageIcon className="w-6 h-6 text-primary-red" />
            Media Gallery
          </h2>

          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                      setSelectedCategory(category);
                      setSelectedMediaIndex(0);
                  }}
                  className={`px-4 py-1.5 rounded text-[10px] font-black uppercase tracking-widest transition-all ${
                    selectedCategory === category
                      ? "bg-primary-red text-white shadow-md shadow-red-200"
                      : "bg-[#F8F9FA] text-gray-500 hover:bg-gray-200 border border-neutral-grey"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Media Display */}
        <div className="relative mb-8 group">
          <div className="aspect-video bg-[#F8F9FA] rounded border border-neutral-grey overflow-hidden relative shadow-inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMediaIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full"
              >
                {selectedMedia?.type === "image" ? (
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.description || "Vehicle image"}
                    className="w-full h-full object-contain cursor-zoom-in"
                    onClick={() => setIsFullscreen(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-black">
                    <video
                      src={selectedMedia?.url}
                      controls
                      className="max-w-full max-h-full"
                      poster={selectedMedia?.thumbnailUrl}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            {allMedia.length > 1 && (
              <>
                <button
                  onClick={handlePrevious}
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 border border-neutral-grey"
                >
                  <ChevronLeft className="w-6 h-6 text-[#333333]" />
                </button>

                <button
                  onClick={handleNext}
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 border border-neutral-grey"
                >
                  <ChevronRight className="w-6 h-6 text-[#333333]" />
                </button>
              </>
            )}

            <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-all">
                <button
                  onClick={() => setIsFullscreen(true)}
                  className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:scale-110 border border-neutral-grey"
                  title="Fullscreen"
                >
                  <Maximize2 className="w-5 h-5 text-[#333333]" />
                </button>
            </div>
          </div>
        </div>

        {/* Thumbnail Gallery */}
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {allMedia.map((media, index) => (
            <motion.div
              key={`${media.type}-${media.id}`}
              whileHover={{ y: -2 }}
              onClick={() => setSelectedMediaIndex(index)}
              className={`relative aspect-square rounded overflow-hidden cursor-pointer border-2 transition-all shadow-sm ${
                index === selectedMediaIndex
                  ? "border-primary-red scale-105 z-10"
                  : "border-neutral-grey hover:border-gray-400"
              }`}
            >
              <img
                src={media.thumbnailUrl}
                alt=""
                className="w-full h-full object-cover"
              />
              {media.type === "video" && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Overlay */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center"
            onClick={() => setIsFullscreen(false)}
          >
            <button className="absolute top-8 right-8 text-white hover:text-primary-red transition-all">
                <X className="w-10 h-10" />
            </button>
            
            <div className="relative max-w-full max-h-screen p-10" onClick={e => e.stopPropagation()}>
                {selectedMedia.type === "image" ? (
                  <img
                    src={selectedMedia.url}
                    className="max-h-[85vh] object-contain"
                  />
                ) : (
                  <video src={selectedMedia.url} controls autoPlay className="max-h-[85vh]" />
                )}
                
                <div className="absolute bottom-[-40px] left-0 right-0 text-center">
                    <p className="text-white text-[11px] font-black uppercase tracking-widest">
                        {selectedMedia.description || `IMAGE ${selectedMediaIndex + 1} OF ${allMedia.length}`}
                    </p>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
