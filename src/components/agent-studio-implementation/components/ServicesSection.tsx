
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink } from 'lucide-react';

type ServiceData = {
  id: string;
  name: string;
  icon: string;
  description: string;
  link: string;
  services: string[];
};

const servicesData: ServiceData[] = [
  {
    id: "salesforce",
    name: "Agentforce Implementation Services",
    icon: "https://www.salesforce.com/news/wp-content/uploads/sites/3/2021/05/Salesforce-logo.jpg",
    description: "Accelerate your customer service transformation with Agentforce Implementation Services. Our experts help you design, build and deploy AI agents that enhance customer experience, automate routine tasks and provide personalized solutions.",
    link: "https://www.salesforce.com/agentforce/",
    services: ["Setup & Configuration", "Custom Use Case Development", "Integration with Salesforce Consulting Suite", "Agent Training & Optimization"]
  },
  {
    id: "microsoft",
    name: "Microsoft Azure AI Foundry / Copilot Studio",
    icon: "https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31",
    description: "Transform your business processes with Microsoft AI technologies. We help you leverage Azure AI Foundry and Copilot Studio to create effective business agents that streamline operations, enhance productivity, and enable innovation.",
    link: "https://azure.microsoft.com/en-us/products/ai-studio",
    services: ["Azure AI Environment Setup", "Copilot Integration", "Custom Agent Development", "Enterprise Deployment"]
  },
  {
    id: "oracle",
    name: "Oracle AI Studio",
    icon: "https://logos-world.net/wp-content/uploads/2020/09/Oracle-Logo.png",
    description: "Harness the power of Oracle AI Studio to create enterprise-grade AI agents. Our Oracle certified experts help you build, train and deploy AI agents that integrate seamlessly with your existing Oracle ecosystem.",
    link: "https://www.oracle.com/artificial-intelligence/",
    services: ["Oracle AI Platform Setup", "Database Integration", "Custom Agent Design", "Security & Compliance"]
  },
  {
    id: "google",
    name: "Google Vertex AI",
    icon: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Google_Cloud.max-1100x1100.png",
    description: "Unlock the potential of Google's advanced AI capabilities with Vertex AI. We help you build, deploy, and scale ML models and AI applications with Google's state-of-the-art tools and infrastructure.",
    link: "https://cloud.google.com/vertex-ai",
    services: ["Vertex AI Implementation", "ML Model Development", "Agent Tuning & Deployment", "Performance Optimization"]
  },
  {
    id: "ibm",
    name: "IBM Watson Studio",
    icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    description: "Leverage IBM's trusted AI technology with Watson Studio implementations. Our experts help you build and scale AI solutions that solve complex business challenges while maintaining governance and trust.",
    link: "https://www.ibm.com/products/watson-studio",
    services: ["Watson Studio Configuration", "Enterprise AI Development", "Integration with IBM Suite", "Model Management & Governance"]
  },
  {
    id: "aws",
    name: "AWS SageMaker",
    icon: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    description: "Build, train, and deploy machine learning models at scale with AWS SageMaker. Our AWS certified team helps you accelerate your AI journey with custom agent development, model training, and enterprise deployment.",
    link: "https://aws.amazon.com/sagemaker/",
    services: ["SageMaker Environment Setup", "Model Training", "Agent Development & Testing", "Production Deployment"]
  }
];

const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState("salesforce");
  
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Our Services</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-gray-800">
            Expert consulting and implementation services across leading AI Agent platforms
          </p>
        </div>
        
        <Tabs defaultValue="salesforce" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="overflow-x-auto pb-4">
            <TabsList className="bg-secondary/50 mb-8 w-full md:w-fit mx-auto">
              {servicesData.map((service) => (
                <TabsTrigger 
                  key={service.id} 
                  value={service.id}
                  className="text-xs md:text-sm"
                >
                  {service.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          
          {servicesData.map((service) => (
            <TabsContent key={service.id} value={service.id} className="animate-fade-in">
              <div className="glass-card rounded-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3">
                  <div className="bg-gradient-to-br from-secondary to-background p-6 flex flex-col justify-center items-center">
                    <div className="bg-white p-4 rounded-lg mb-6 w-40 h-20 flex items-center justify-center">
                      <img 
                        src={service.icon} 
                        alt={service.name} 
                        className="max-h-full max-w-full object-contain" 
                      />
                    </div>
                    <h3 className="font-bold text-xl mb-2 text-center">{service.name}</h3>
                    <Button variant="default" size="sm" className="mt-4" asChild>
                      <a href={service.link} target="_blank" rel="noopener noreferrer">
                        Learn More <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                  
                  <div className="md:col-span-2 p-6">
                    <h4 className="text-lg font-semibold mb-4 text-primary">Platform Overview</h4>
                    <p className="mb-6 text-gray-800">{service.description}</p>
                    
                    <h4 className="text-lg font-semibold mb-4 text-primary">Our Offerings</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.services.map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-8">
                      <Button variant="outline" className="mt-4" asChild>
                        <a href="#contact">
                          Discuss Your {service.name} Project
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ServicesSection;
