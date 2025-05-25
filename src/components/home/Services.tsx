
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";

const services = [
  {
    id: "tableau",
    name: "Tableau",
    icon: <img 
    src="https://img.icons8.com/color/48/tableau-software.png" 
    alt="tableau-software" 
    className="w-6 h-6 object-contain" 
  />
  ,
    description: "Maximize your Tableau investment with our expert implementation, migration, and optimization services to unlock the full potential of your data.",
    features: [
      "Tableau Server to Cloud Migration",
      "Tableau Next Implementation",
      "Custom Dashboard Development",
      "Tableau Accelerators",
      "Performance Optimization"
    ],
    link: "/services/tableau"
  },
  {
    id: "power-bi",
    name: "Power BI",
    icon: <img  src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="power-bi-2021" className="w-6 h-6 object-contain"/>,
    description: "Transform your data visualization capabilities with our comprehensive Power BI services, from implementation to advanced analytics.",
    features: [
      "Power Platform Integration",
      "Fabric Migration and Implementation",
      "Report Development & Optimization",
      "DAX Formula Optimization",
      "Power BI Training & Support"
    ],
    link: "/services/power-bi"
  },
  {
    id: "salesforce",
    name: "Salesforce",
    icon: <img className="w-6 h-6 object-contain" src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-salesforces-an-american-cloud-based-and-crm-software-company-logo-color-tal-revivo.png" alt="external-salesforces-an-american-cloud-based-and-crm-software-company-logo-color-tal-revivo"/>,
    description: "Unlock the full potential of your Salesforce investment with our implementation, customization, and integration services.",
    features: [
      "Salesforce Data Cloud Implementation",
      "Agentforce Integration",
      "CRM Customization & Optimization",
      "Custom App Development",
      "Salesforce Einstein Integration"
    ],
    link: "/services/salesforce"
  },
  {
    id: "snowflake",
    name: "Snowflake",
    icon: "❄️",
    description: "Leverage Snowflake's power for your data warehouse and analytics needs with our expert implementation and optimization services.",
    features: [
      "Data Warehouse Implementation",
      "Performance Optimization",
      "Security & Governance",
      "ETL/ELT Pipeline Development",
      "Integration with BI Tools"
    ],
    link: "/services/snowflake"
  },
  {
    id: "ai-consulting",
    name: "AI Consulting",
    icon: "🧠",
    description: "Navigate your AI transformation journey with our strategic consulting services, from roadmap development to implementation.",
    features: [
      "AI Readiness Assessment",
      "AI Strategy Development",
      "Proof of Concept Implementation",
      "AI Solution Architecture",
      "AI Change Management"
    ],
    link: "/services/ai-consulting"
  }
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section className="py-20 bg-repoz-off-white">
      <div className="main-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={mainControls}
          className="text-center mb-14"
        >
          <motion.span variants={itemVariants} className="inline-block bg-repoz-light-blue text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Our Services
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-repoz-soft-black mb-4">
            Expert Services Across Leading Platforms
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive services for the leading business intelligence and analytics platforms, helping you maximize your technology investments.
          </motion.p>
        </motion.div>

        <Tabs defaultValue="tableau" className="w-full">
          <TabsList className="flex flex-wrap justify-center space-x-2 mb-8">
            {services.map((service) => (
              <TabsTrigger 
                key={service.id}
                value={service.id}
                className="px-4 py-2 data-[state=active]:bg-repoz-blue data-[state=active]:text-white "
              >
                <span className="mr-2">{service.icon}</span>
                {service.name}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {services.map((service) => (
            <TabsContent key={service.id} value={service.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl overflow-hidden shadow-soft"
              >
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">
                    {service.name} Services
                  </h3>
                  <p className="text-gray-600 mb-6 text-lg">{service.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="text-lg font-medium mb-4">Key Services</h4>
                      <ul className="space-y-3">
                        {service.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <div className="h-6 w-6 rounded-full bg-repoz-light-blue text-repoz-blue flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center justify-center bg-repoz-light-blue bg-opacity-30 rounded-lg p-8">
                      <div className="text-center">
                        <div className="mb-4">
                          {typeof service.icon === "string" ? (
                            <span className="text-6xl">{service.icon}</span>
                          ) : (
                            
                            React.cloneElement(service.icon, { className: "w-12 h-12 object-contain mx-auto" })
                          )}
                        </div>
                        <p className="text-gray-600 mb-4">
                          Ready to enhance your {service.name} capabilities?
                        </p>
                        <Button 
                          asChild
                          className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
                                     hover:from-[#0056b3] hover:to-[#007BFF] 
                                     transition-all text-white font-medium 
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
                                     rounded-full px-6 py-3" 
                        >
                          <Link to={service.link}>
                            Explore {service.name} Services
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Services;
