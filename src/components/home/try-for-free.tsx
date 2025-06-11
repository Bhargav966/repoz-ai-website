// GlassCard.tsx (No changes needed here, it sets the flag and navigates)
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Header from '../layout/header';
import Footer from '../layout/Footer';
import { useNavigate } from 'react-router-dom';

interface CardData {
  id: number;
  title: string;
  description: string;
  href: string;
  image: string;
}

const cardData: CardData[] = [
  {
    id: 1,
    title: "Viz Agent",
    description: "Transform raw data into compelling visualizations with our state-of-the-art data visualization agent.",
    href: "/viz-agent",
    image: "./viz-agent.png",
  },
  {
    id: 2,
    title: "Smart-Ai-Migrator",
    description: "Seamlessly migrate your Tableau dashboards to Power BI with minimal disruption and maximum accuracy.",
    href: "/smart-ai-migrator",
    image: "./AIMigrator.png",
  },
  {
    id: 3,
    title: "ReportEstimator",
    description: "Streamline your reporting processes with real-time ETA estimations and automated workflows.",
    href: "/report-eta",
    image: "./estimator.png",
  },
  {
    id: 4,
    title: "LineageX",
    description: "Simplify debugging with intelligent trace logging and logical error resolution tools.",
    href: "/lineage-x",
    image: "./lineageX.png",
  },
  {
    id: 5,
    title: "Auto Test",
    description: "Enhance software quality with reliable and efficient automated testing solutions.",
    href: "/auto-test",
    image: "./auto-test.png",
  },
  {
    id: 6,
    title: "Meta Insight",
    description: "Unlock deep insights from your data with advanced analytics and AI-powered solutions.",
    href: "/meta-insight",
    image: "./analyzer.png",
  },
];

interface CardItemProps extends Omit<CardData, "id"> {
  onTryForFree: (href: string, title: string) => void;
}

const CardItem = ({ title, description, href, image, onTryForFree }: CardItemProps) => {
  return (
    <div className="glass-card overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl rounded-xl">
      <div className="p-6 flex flex-col h-full">
        <img src={image} alt={title} className="w-full h-48 object-fit rounded-t-xl mb-4" />
        <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button
          onClick={() => onTryForFree(href, title)}
          className="mt-auto flex items-center gap-1 text-blue-600 font-medium hover:text-blue-800 transition-colors group"
        >
          {(title === "Auto Test" || title === "Meta Insight") ? "Contact Us" : "Try For Free"}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      {(title === "Viz Agent" || title === "Smart-Ai-Migrator") && (
        <div className="absolute -top-0 -right-[0%] text-white p-3">
          <img src="/Feature-Icon.png" alt="" className="h-6 w-6" />
        </div>
      )}
    </div>
  );
};

const GlassCard = () => {
  const navigate = useNavigate();

  const handleTryForFree = (href: string, title: string) => {
    sessionStorage.setItem('showContactFormAfterNavigation', 'true');
    sessionStorage.setItem('currentPageTitle', title);
    navigate(href);
  };

  return (
    <div className="min-h-screen gradient-bg py-16 px-4 sm:px-6 lg:px-8">
      <Header />
      <div className="max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {cardData.map((card) => (
            <CardItem key={card.id} {...card} onTryForFree={handleTryForFree} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default GlassCard;