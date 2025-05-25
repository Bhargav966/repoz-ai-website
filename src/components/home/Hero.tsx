import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroProps {
  onMeetingRequest: () => void;
}

// Define your slide content here
const slides = [
  {
    title: "Seamlessly Migrate Your Business Intelligence Assets",
    subtitle:
      "Transform your dashboards from Tableau, Power BI, Looker, and more with a simple drag and drop. No coding required.",
    primaryButtonText: "Start Migrating Now",
    secondaryButtonText: "See How It Works",
    secondaryButtonLink: "/bi-migration",
  },
  {
    title: "Intelligent AI Agents for Business Transformation",
    subtitle:
      "Deploy purpose-built AI agents that automate workflows, analyze data, and provide actionable insights across your organization.",
    primaryButtonText: "Schedule a Demo",
    secondaryButtonText: "Explore Use Cases",
    secondaryButtonLink: "/products/agentforce",
  },
  {
    title: "Specialized AI Agents for Every Data Challenge",
    subtitle:
      "Explore our library of purpose-built AI agents designed to solve specific challenges in business intelligence, data engineering, and analytics.",
    primaryButtonText: "Get Agent Recommendations",
    secondaryButtonText: "Request Custom Agent",
    secondaryButtonLink: "/products/ai-agents",
  },
];

const slideVariants = {
  initial: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  }),
};

const Hero = ({ onMeetingRequest }: HeroProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full pt-32 pb-20 min-h-[80vh] flex items-center relative overflow-hidden ">
      {/* Background gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-repoz-light-blue to-white opacity-70 -z-10"></div>

      {/* Abstract shapes */}
      <div className="absolute top-24 -right-24 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl -z-10 animate-float"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl -z-10 animate-float animation-delay-2000"></div>

      <div className="w-full relative px-4 md:px-8 ">
        <AnimatePresence custom={direction} initial={false}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full text-center absolute inset-0 flex flex-col justify-center items-center"
          >
            {/* Badge for slide 1 and slide 2 */}
            <p
              className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              style={{
                backgroundColor: "#e2f1ff",
                color: "#0070f9",
                padding: "10px",
                width: "200px",
                borderRadius: "50px",
                fontSize: "15px",
              }}
            >
              {currentSlide === 0
                ? "BI Migrator"
                : currentSlide === 1
                ? "Salesforce Agentforce"
                : "AI Agent Library"}
            </p>

            <motion.h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              {currentSlide === 0 ? (
                <>
                  Seamlessly Migrate Your{" "}
                  <span className="text-blue-500">Business</span> <br />
                  <span className="text-blue-500">Intelligence</span> Assets
                </>
              ) : currentSlide === 1 ? (
                <>
                  Intelligent AI Agents for{" "}
                  <span className="text-blue-500">Business</span> <br />
                  <span className="text-blue-500">Transformation</span>
                </>
              ) : currentSlide === 2 ? (
                <>
                  Specialized <span className="text-blue-500">AI Agents</span> for Every{" "}
                  <br />
                  Data Challenge
                </>
              ) : (
                slides[currentSlide].title
              )}
            </motion.h1>

            <motion.p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {slides[currentSlide].subtitle}
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                  hover:from-[#0056b3] hover:to-[#007BFF]
                  transition-all text-white font-medium
                  shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                  rounded-full px-6 py-3"
                onClick={onMeetingRequest}
              >
                {currentSlide === 2 && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-bot mr-2 h-5 w-5"
                  >
                    <path d="M12 8V4H8"></path>
                    <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                    <path d="M2 14h2"></path>
                    <path d="M20 14h2"></path>
                    <path d="M15 13v2"></path>
                    <path d="M9 13v2"></path>
                  </svg>
                )}
                {slides[currentSlide].primaryButtonText}
                {currentSlide === 0 && (
                  <ArrowRight className="ml-2 h-5 w-5" />
                )}
              </Button>
              {slides[currentSlide].secondaryButtonLink ? (
                <Link
                  target={currentSlide === 0 ? "_blank" : undefined}
                  to={slides[currentSlide].secondaryButtonLink}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className={`border-gray-300 hover:bg-gray-100 transition-all duration-300 rounded-full px-6 py-3 ${
                      currentSlide === 1
                        ? "text-blue-500 border-blue-500"
                        : currentSlide === 2
                        ? "text-blue-500"
                        : ""
                    }`}
                  >
                    {currentSlide === 2 && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-circle-plus mr-2 h-5 w-5 "
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M8 12h8"></path>
                        <path d="M12 8v8"></path>
                      </svg>
                    )}
                    {slides[currentSlide].secondaryButtonText}
                    {currentSlide === 1 && (
                      <ArrowRight className="ml-2 h-5 w-5 text-blue-500" />
                    )}
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="outline"
                  size="lg"
                  className={`border-gray-300 hover:bg-gray-100 transition-all duration-300 rounded-full px-6 py-3 ${
                    currentSlide === 1
                      ? "text-blue-500 border-blue-500"
                      : currentSlide === 2
                      ? "text-blue-500"
                      : ""
                  }`}
                >
                  {currentSlide === 2 && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-circle-plus mr-2 h-5 w-5"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M8 12h8"></path>
                      <path d="M12 8v8"></path>
                    </svg>
                  )}
                  {slides[currentSlide].secondaryButtonText}
                  {currentSlide === 1 && (
                    <ArrowRight className="ml-2 h-5 w-5 text-blue-500" />
                  )}
                </Button>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-4">
          <button
            onClick={prevSlide}
            className="p-2 bg-white bg-opacity-80 rounded-full shadow-md hover:bg-opacity-100 transition"
          >
            <ArrowLeft className="h-6 w-6 text-blue-500" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 bg-white bg-opacity-80 rounded-full shadow-md hover:bg-opacity-100 transition"
          >
            <ArrowRight className="h-6 w-6 text-blue-500" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;