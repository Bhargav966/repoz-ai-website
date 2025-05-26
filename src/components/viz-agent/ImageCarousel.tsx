
import { templateMappings } from "@/utils/templateMappings";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

interface ImageCarouselProps {
  onSelectImage: (imagePath: string, templateName: string) => void;
  isSelectable: boolean;
  uploadedImages?: string[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ 
  onSelectImage, 
  isSelectable, 
  uploadedImages = []
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImagePath, setSelectedImagePath] = useState<string | null>(null);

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

  const getGradientForImage = (imagePath: string, index: number) => {
    const imageIndex = defaultImages.indexOf(imagePath);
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
    setCurrentIndex(0);
    setSelectedImagePath(null);
  }, [uploadedImages]);

  const handleNext = () => setCurrentIndex((current) => (current + 1) % length);
  const handlePrev = () => setCurrentIndex((current) => (current - 1 + length) % length);

  const handleSelectImage = (imagePath: string) => {
    if (!isSelectable) return;
    
    setSelectedImagePath(imagePath);
    const templateName = templateMappings[imagePath] || "";
    console.log(`Selected template: ${templateName} for image path: ${imagePath}`);
    onSelectImage(imagePath, templateName);
  };

  const handleImageClick = (imagePath: string) => {
    handleSelectImage(imagePath);
  };

  const handleRadioChange = (imagePath: string) => {
    handleSelectImage(imagePath);
  };

  return (
    <div className="w-full relative">
      <div className="flex items-center justify-center space-x-4 my-4">
        <button 
          onClick={handlePrev} 
          aria-label="Previous slide" 
          className="p-2 hover:bg-gray-200 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>

        {visibleIndices.map((idx) => {
          const imagePath = carouselImages[idx];
          const templateName = templateMappings[imagePath] || "";
          const isSelected = selectedImagePath === imagePath;
          const isCenterImage = idx === currentIndex;

          return (
            <div
              key={`slide-${idx}`}
              className={`relative overflow-hidden h-[220px] transition-all duration-300 ease-in-out rounded-lg cursor-pointer ${
                getGradientForImage(imagePath, idx)
              } ${isCenterImage ? 'w-1/2 scale-100 z-20' : 'w-1/4 scale-90 opacity-80'} ${
                isSelected ? 'ring-4 ring-blue-500 ring-opacity-75' : ''
              }`}
              onClick={() => handleImageClick(imagePath)}
            >
              {isCenterImage && isSelectable && (
                <input
                  type="radio"
                  name="carousel-radio"
                  className="absolute top-2 left-2 z-20 w-4 h-4 cursor-pointer"
                  checked={isSelected}
                  onChange={() => handleRadioChange(imagePath)}
                  onClick={(e) => e.stopPropagation()}
                />
              )}
              <img
                src={imagePath}
                alt={templateName || "Template"}
                className="object-contain w-full h-[97%] center pointer-events-none"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.svg";
                }}
              />
              {isSelected && (
                <div className="absolute inset-0 bg-blue-500 bg-opacity-20 pointer-events-none" />
              )}
            </div>
          );
        })}

        <button 
          onClick={handleNext} 
          aria-label="Next slide" 
          className="p-2 hover:bg-gray-200 rounded-full transition-colors"
        >
          <ArrowRight size={24} />
        </button>
      </div>

      <div className="flex justify-center mt-4 gap-2">
        {carouselImages.map((imagePath, idx) => {
          const templateName = templateMappings[imagePath] || "";
          const isSelected = selectedImagePath === imagePath;
          return (
            <button
              key={`indicator-${idx}`}
              onClick={() => {
                setCurrentIndex(idx);
                if (isSelectable) {
                  handleSelectImage(imagePath);
                }
              }}
              className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${
                idx === currentIndex ? 'bg-blue-500' : 'bg-gray-300'
              } ${isSelected ? 'ring-2 ring-blue-400' : ''}`}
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
