
import { templateMappings } from "@/utils/templateMappings";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

interface ImageCarouselProps {
  onSelectImage: (imagePath: string, templateName: string) => void;
  isSelectable: boolean;
  uploadedImages?: string[]; // Made optional
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ 
  onSelectImage, 
  isSelectable, 
  uploadedImages = [] // Default to empty array
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultImages = [
    '/Template-Image1.jpeg', 
    '/Template-Image2.jpeg',    
    '/Template-Image3.jpeg',    
    '/Template-Image4.jpeg',    
    '/Template-Image5.jpeg',   
    '/Template-Image6.jpeg',    
    '/Template-Image7.jpeg',   
    '/Template-Image8.jpeg',    
    '/Template-Image9.jpeg',    
    '/Template-Image10.jpeg'    
  ];

  // Dynamic image list from uploadedImages or default
  const carouselImages = uploadedImages.length > 0 ? uploadedImages : defaultImages;

  const gradientClasses = [
    'bg-gradient-to-br from-blue-800', 
    'bg-gradient-to-br from-black to-green-300',   
    'bg-gradient-to-br from-black to-yellow-200', 
    'bg-gradient-to-br from-white to-green-800', 
    'bg-gradient-to-br from-yellow-500 to-gray-500', 
    'bg-gradient-to-br from-blue-500 to-yellow-500', 
    'bg-gradient-to-br from-blue-400 to-gray-900', 
    'bg-gradient-to-br from-green-800 to-gray-800', 
    'bg-gradient-to-br from-blue-800 to-green-500',   
    'bg-gradient-to-br from-blue-500 to-orange-600', 
  ];

  // Map each image to its consistent gradient class
  const getGradientForImage = (imagePath: string, index: number) => {
    // Use the image's index in the defaultImages array to determine its gradient
    const imageIndex = defaultImages.indexOf(imagePath);
    // If it's a default image, use its fixed index, otherwise use the provided index
    return gradientClasses[imageIndex !== -1 ? imageIndex : index % gradientClasses.length];
  };

  const length = carouselImages.length;

  const getVisibleIndices = (current: number) => {
    const prev = (current - 1 + length) % length;
    const next = (current + 1) % length;
    return [prev, current, next];
  };

  const [visibleIndices, setVisibleIndices] = useState(getVisibleIndices(currentIndex));

  useEffect(() => {
    setVisibleIndices(getVisibleIndices(currentIndex));
  }, [currentIndex, length]);

  useEffect(() => {
    setCurrentIndex(0); // Reset index when image list changes
  }, [uploadedImages]);

  const handleNext = () => setCurrentIndex((current) => (current + 1) % length);
  const handlePrev = () => setCurrentIndex((current) => (current - 1 + length) % length);

  const handleSelectImage = (imagePath: string) => {
    const templateName = templateMappings[imagePath] || "";
    onSelectImage(imagePath, templateName);
  };

  return (
    <div className="w-full relative">
      <div className="flex items-center justify-center space-x-4 my-4">
        <button onClick={handlePrev} aria-label="Previous slide" className="p-2 hover:bg-gray-200 rounded-full">
          <ArrowLeft size={24} />
        </button>

        {visibleIndices.map((idx) => {
          const imagePath = carouselImages[idx];
          const templateName = templateMappings[imagePath] || "";

          return (
            <div
              key={`slide-${idx}`}
              className={`relative overflow-hidden h-[220px] transition-all duration-300 ease-in-out rounded-lg ${
                getGradientForImage(imagePath, idx)
              } ${idx === currentIndex ? 'w-1/2 scale-100 z-20' : 'w-1/4 scale-90 opacity-80'}`}
            >
              {idx === currentIndex && isSelectable && (
                <input
                  type="radio"
                  name="carousel-radio"
                  className="absolute top-2 left-2 z-20 w-4 h-4"
                  onChange={() => handleSelectImage(imagePath)}
                />
              )}
              <img
                src={imagePath}
                alt={templateName || "Template"}
                className="object-contain w-full h-[97%] center"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.svg";
                }}
              />
            </div>
          );
        })}

        <button onClick={handleNext} aria-label="Next slide" className="p-2 hover:bg-gray-200 rounded-full">
          <ArrowRight size={24} />
        </button>
      </div>

      {/* Indicators */}
      <div className="flex justify-center mt-4 gap-2">
        {carouselImages.map((imagePath, idx) => {
          const templateName = templateMappings[imagePath] || "";
          return (
            <button
              key={`indicator-${idx}`}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                idx === currentIndex ? 'bg-blue-500' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${idx + 1}${templateName ? ': ' + templateName : ''}`}
              title={templateName || undefined}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ImageCarousel;
