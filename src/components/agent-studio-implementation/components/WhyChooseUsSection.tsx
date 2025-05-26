
import React from 'react';
import { Award, Zap, Box, Cloud } from 'lucide-react';

const features = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "Certified AI & Cloud Experts",
    description: "Our team holds certifications across all major AI platforms and cloud providers, ensuring expert implementation and guidance."
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: "Fast Implementation Model",
    description: "Our proven methodology accelerates time-to-value with rapid deployment and integration of AI agent solutions."
  },
  {
    icon: <Box className="h-10 w-10 text-primary" />,
    title: "Pre-built Templates & Accelerators",
    description: "Jump-start your AI initiatives with our library of pre-built templates, connectors, and industry-specific accelerators."
  },
  {
    icon: <Cloud className="h-10 w-10 text-primary" />,
    title: "Multi-cloud & Hybrid AI Readiness",
    description: "Seamlessly integrate AI agents across your hybrid infrastructure with our multi-cloud expertise and connectors."
  }
];

const WhyChooseUsSection = () => {
  return (
    <section id="why-us" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Why Choose Us</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-gray-800">
            What makes our AI implementation services stand out
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-6 rounded-xl border border-white/10 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
              </div>
              <p className="text-gray-800 ml-0 md:ml-16">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
