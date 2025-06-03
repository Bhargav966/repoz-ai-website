import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, Calendar } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const slides = [
  {
    title: "Transform your Business Intelligence with AI-Powered migration",
    subtitle: "Seamlessly migrate from legacy BI platforms to modern analytics solutions. Our drag-and-drop interface requires no coding - just intelligent automation that preserves your data integrity while accelerating your digital transformation.",
    primaryButtonText: "Ready to Migrate?",
    secondaryButtonText: "Watch Demo",
    secondaryButtonLink: "/bi-migration/#demo-page",
    badge: "BI Migration Suite",
    image: "/AIMigrator.png"
  },
  {
    title: "Deploy Intelligent AI Agents that work around the clock",
    subtitle: "Harness the power of autonomous AI Agents designed for enterprise-scale data operations. From automated workflows to real-time analytics, our agents deliver continuous value while you focus on strategic initiatives.",
    primaryButtonText: "Schedule Consultation",
    secondaryButtonText: "Explore Solutions",
    secondaryButtonLink: "/products/agent-studio-implementation",
    badge: "AI Agent Studio",
    image: "https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg"
  },
  {
    title: "Access Purpose-Built AI Agents for every data challenge",
    subtitle: "Choose from our comprehensive library of specialized AI Agents, each engineered to solve specific business intelligence and data engineering challenges. Custom agents available for unique requirements.",
    primaryButtonText: "Get Recommendations",
    secondaryButtonText: "Browse Agent Library",
    secondaryButtonLink: "/products/ai-agents",
    badge: "AI Agent",
    image: "/viz-agent.png"
  },
];

const Hero = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isVisibleRef = useRef(true); // Using a ref for isVisible

  const handleMeetingRequest = () => {
    console.log("Meeting request triggered");
  };

  const navigate = useNavigate();

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = (index: number) => {
    clearTimer();
    // Only start timer if page is visible
    if (!isVisibleRef.current) return;

    const duration = index === 0 ? 10000 : 5000; // 10 seconds for first slide, 5 for others
    timerRef.current = setTimeout(() => {
      if (api && isVisibleRef.current) {
        api.scrollNext();
      }
    }, duration);
  };

  // Handle page visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      isVisibleRef.current = !document.hidden;
      if (isVisibleRef.current) {
        // Restart timer with current slide's duration when page becomes visible
        if (api) {
          startTimer(api.selectedScrollSnap());
        }
      } else {
        clearTimer();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearTimer();
    };
  }, [api]); // Add api to dependency array to ensure latest api instance is used

  useEffect(() => {
    if (!api) return;

    // Initialize to the first slide and start timer
    setCurrent(0);
    api.scrollTo(0);
    if (isVisibleRef.current) {
      startTimer(0);
    }

    const handleSelect = () => {
      const newIndex = api.selectedScrollSnap();
      setCurrent(newIndex);
      if (isVisibleRef.current) {
        startTimer(newIndex);
      }
    };

    api.on("select", handleSelect);

    return () => {
      api.off("select", handleSelect);
      clearTimer(); // Clear timer on unmount
    };
  }, [api]); // Only depend on `api`

  const getTitleWithHighlight = (slideIndex: number) => {
    switch (slideIndex) {
      case 0:
        return <>Transform your <span className="text-blue-600">Business Intelligence</span> with AI-Powered migration</>;
      case 1:
        return <>Deploy Intelligent <span className="text-blue-600">AI Agents</span> that work around the clock</>;
      case 2:
        return <>Access Purpose-Built <span className="text-blue-600">AI Agents</span> for every data challenge</>;
      default:
        return slides[slideIndex].title;
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-600 opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-32 pb-20">
        <Carousel
          setApi={setApi}
          className="w-full"
          opts={{
            align: "start",
            loop: true,
            startIndex: 0,
          }}
        >
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="grid lg:grid-cols-12 gap-12 items-center min-h-[70vh]">
                  {/* Content Section */}
                  <div className="lg:col-span-7 space-y-8">
                    <div className="animate-fade-in">
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
                        {slide.badge}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight animate-fade-in">
                      {getTitleWithHighlight(index)}
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-2xl animate-fade-in">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-300 hover-scale"
                        onClick={() => {
                          if (index === 0) {
                            navigate("/try-for-free");
                          } else if (index === 1) {
                            navigate("/contact");
                          } else if (index === 2) {
                            navigate("/contact");
                          }
                          else {
                            handleMeetingRequest(); // Fallback if no specific navigation
                          }
                        }}
                      >
                        {index === 0 ? (
                          <>
                            <PlayCircle className="mr-2 h-5 w-5" />
                            {slide.primaryButtonText}
                          </>
                        ) : (
                          <>
                            <Calendar className="mr-2 h-5 w-5" />
                            {slide.primaryButtonText}
                          </>
                        )}
                      </Button>

                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover-scale"
                      >
                        <Link
                          target={index === 0 ? "_blank" : undefined}
                          to={slide.secondaryButtonLink}
                        >
                          {slide.secondaryButtonText}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                    </div>

                    <div className="flex items-center space-x-8 pt-8 animate-fade-in">
                      {index === 0 && (
                      <>
                        <div className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">20+</span> Successful Migrations
                        </div>
                        <div className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">72%</span> Data Accuracy
                        </div>
                      </>
                      )}
                      {index === 1 && (
                      <>
                        <div className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">10+</span> Implementations
                        </div>
                        <div className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">20+</span> Experts
                        </div>
                      </>
                      )}
                      {index === 2 && (
                      <>
                        <div className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">50+</span> AI Agents
                        </div>
                        <div className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">Custom</span> Solutions Available
                        </div>
                      </>
                      )}
                    </div>
                  </div>

                  {/* Visual Section */}
                  <div className="lg:col-span-5 mr-[5%] relative">
                    <div className="relative animate-scale-in">
                      <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                        <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                          <img
                            src={slide.image}
                            className="w-full h-full object-fit"
                            alt={`Slide visual ${index + 1}`}
                          />
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-xl shadow-lg">
                          <img src="./logo.png" alt="" className="h-6 w-6"/>
                        </div>
                        <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
                          <span className="text-white text-sm">✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute left-4 top-1/2 transform -translate-y-1/2 h-12 w-12 bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg border-0" />
          <CarouselNext className="absolute right-4 top-1/2 transform -translate-y-1/2 h-12 w-12 bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg border-0" />
        </Carousel>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === current ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;