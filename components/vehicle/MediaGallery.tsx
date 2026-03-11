"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Play,
  Image as ImageIcon,
  Maximize2,
  RotateCcw,
} from "lucide-react";
import { Vehicle, VehicleImage, VehicleVideo } from "@/types/vehicle";

interface MediaGalleryProps {
  vehicle: Vehicle;
}

type MediaItem =
  | (VehicleImage & { type: "image"; description?: string })
  | (VehicleVideo & { type: "video"; description?: string });

export default function MediaGallery({ vehicle }: MediaGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Exterior",
    "Interior",
    "Damage",
    "Engine",
    "Dashboard",
  ];

  const filteredImages =
    selectedCategory === "All"
      ? vehicle.media.images
      : vehicle.media.images.filter((img) => img.category === selectedCategory);

  const allMedia = [
    ...filteredImages.map((img) => ({ ...img, type: "image" as const })),
    ...vehicle.media.videos.map((video) => ({
      ...video,
      type: "video" as const,
      description: `${video.type} - ${video.duration ? `${Math.floor(video.duration / 60)}:${(video.duration % 60).toString().padStart(2, "0")}` : ""}`,
    })),
  ];

  const selectedMedia = allMedia[selectedImageIndex];

  const handlePrevious = () => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? allMedia.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) =>
      prev === allMedia.length - 1 ? 0 : prev + 1,
    );
  };

  const handleDownload = () => {
    if (selectedMedia.type === "image") {
      const link = document.createElement("a");
      link.href = selectedMedia.url;
      link.download = `${vehicle.year}-${vehicle.make}-${vehicle.model}-${selectedMedia.id}.jpg`;
      link.click();
    }
  };

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setIsFullscreen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-blue-600" />
            Media Gallery
          </h2>

          <div className="flex items-center gap-4">
            {/* Category Filter */}
            <div className="flex gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>

            {/* 360° View Badge */}
            {vehicle.media.has360View && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                360° View Available
              </motion.div>
            )}
          </div>
        </div>

        {/* Main Media Display */}
        <div className="relative mb-6">
          <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedImageIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                {selectedMedia.type === "image" ? (
                  <img
                    src={selectedMedia.url}
                    alt={
                      selectedMedia.description ||
                      `${vehicle.year} ${vehicle.make} ${vehicle.model}`
                    }
                    className="w-full h-full object-contain cursor-pointer"
                    onClick={() => handleImageClick(selectedImageIndex)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-black">
                    <video
                      src={selectedMedia.url}
                      controls
                      className="max-w-full max-h-full"
                      poster={selectedMedia.thumbnailUrl}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            {allMedia.length > 1 && (
              <>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePrevious}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-800" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg"
                >
                  <ChevronRight className="w-5 h-5 text-gray-800" />
                </motion.button>
              </>
            )}

            {/* Media Type Badge */}
            <div className="absolute top-4 left-4">
              <div className="bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                {selectedMedia.type === "image" ? (
                  <>
                    <ImageIcon className="w-4 h-4" />
                    Image
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Video
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex gap-2">
              {selectedMedia.type === "image" && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleDownload}
                  className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg"
                  title="Download image"
                >
                  <Download className="w-4 h-4 text-gray-800" />
                </motion.button>
              )}

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsFullscreen(true)}
                className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg"
                title="Fullscreen"
              >
                <Maximize2 className="w-4 h-4 text-gray-800" />
              </motion.button>
            </div>
          </div>

          {/* Media Counter */}
          <div className="text-center mt-2 text-sm text-gray-600">
            {selectedImageIndex + 1} of {allMedia.length}
          </div>
        </div>

        {/* Thumbnail Gallery */}
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
          {allMedia.map((media, index) => (
            <motion.div
              key={`${media.type}-${media.id}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedImageIndex(index)}
              className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                index === selectedImageIndex
                  ? "border-blue-500 shadow-lg"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {media.type === "image" ? (
                <img
                  src={media.thumbnailUrl}
                  alt={media.description}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full relative">
                  <img
                    src={media.thumbnailUrl}
                    alt={media.type}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                </div>
              )}

              {/* Category Badge */}
              {media.type === "image" && (
                <div className="absolute bottom-1 left-1 bg-black/60 text-white text-xs px-1 rounded">
                  {media.category}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setIsFullscreen(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-7xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsFullscreen(false)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300"
              >
                <X className="w-8 h-8" />
              </motion.button>

              {/* Fullscreen Media */}
              <div className="relative">
                {selectedMedia.type === "image" ? (
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.description}
                    className="max-w-full max-h-[80vh] object-contain"
                  />
                ) : (
                  <video
                    src={selectedMedia.url}
                    controls
                    autoPlay
                    className="max-w-full max-h-[80vh]"
                    poster={selectedMedia.thumbnailUrl}
                  >
                    Your browser does not support the video tag.
                  </video>
                )}

                {/* Navigation */}
                {allMedia.length > 1 && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handlePrevious}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-3 shadow-lg"
                    >
                      <ChevronLeft className="w-6 h-6 text-gray-800" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-3 shadow-lg"
                    >
                      <ChevronRight className="w-6 h-6 text-gray-800" />
                    </motion.button>
                  </>
                )}
              </div>

              {/* Media Info */}
              <div className="text-center mt-4 text-white">
                <div className="text-lg font-medium">
                  {selectedMedia.description ||
                    `${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                </div>
                <div className="text-sm text-gray-300">
                  {selectedImageIndex + 1} of {allMedia.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
