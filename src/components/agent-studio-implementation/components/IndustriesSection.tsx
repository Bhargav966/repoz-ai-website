
import React from 'react';
import { Building2, ShoppingBag, Landmark, Factory, Phone, Building } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const industriesData = [
  {
    name: "Healthcare",
    icon: <Building2 className="h-8 w-8 mb-4 text-primary" />,
    useCases: ["Patient Support Agents", "Medical Data Analysis", "Care Coordination"]
  },
  {
    name: "Retail",
    icon: <ShoppingBag className="h-8 w-8 mb-4 text-primary" />,
    useCases: ["Customer Service Agents", "Inventory Management", "Personalized Recommendations"]
  },
  {
    name: "Finance",
    icon: <Landmark className="h-8 w-8 mb-4 text-primary" />,
    useCases: ["Financial Advisory Agents", "Fraud Detection", "Compliance Automation"]
  },
  {
    name: "Manufacturing",
    icon: <Factory className="h-8 w-8 mb-4 text-primary" />,
    useCases: ["Supply Chain Optimization", "Predictive Maintenance", "Quality Control"]
  },
  {
    name: "Telecom",
    icon: <Phone className="h-8 w-8 mb-4 text-primary" />,
    useCases: ["Customer Support Bots", "Network Optimization", "Service Recommendation"]
  },
  {
    name: "Public Sector",
    icon: <Building className="h-8 w-8 mb-4 text-primary" />,
    useCases: ["Citizen Service Agents", "Data Analysis", "Process Automation"]
  }
];

const useCaseCategories = [
  {
    title: "Customer Support Agents",
    description: "AI agents that provide 24/7 support, answer questions, and resolve issues"
  },
  {
    title: "Migration Assistants",
    description: "Intelligent agents that help with data and system migrations"
  },
  {
    title: "Automation Bots",
    description: "Process-specific agents that automate repetitive tasks and workflows"
  },
  {
    title: "Recommendation Systems",
    description: "AI agents that analyze data to offer personalized recommendations"
  }
];

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-20 bg-gradient-to-b from-brand-dark to-brand-dark-blue">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Industries we serve</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-gray-800">
            Tailored AI agent solutions for diverse industry needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {industriesData.map((industry, index) => (
            <Card key={index} className="glass-card border-white/10 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className='mt-2'>
                    {industry.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{industry.name}</h3>
                </div>
                
                <ul className="space-y-2">
                  {industry.useCases.map((useCase, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      <span className="text-gray-800">{useCase}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="bg-secondary/20 rounded-xl p-8 mt-12">
          <h3 className="text-2xl font-semibold mb-8 text-center">Common Agent use cases</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCaseCategories.map((category, index) => (
              <div key={index} className="bg-background/40 backdrop-blur-sm p-6 rounded-lg border border-white/5">
                <h4 className="font-semibold text-primary mb-3">{category.title}</h4>
                <p className="text-gray-800 text-sm">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
