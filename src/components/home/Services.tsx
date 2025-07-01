import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";

const services = [
  {
    id: "tableau",
    name: "Tableau",
    icon: <img src="https://img.icons8.com/color/48/tableau-software.png" alt="tableau" />,
    description: "Accelerate your Tableau transformation...",
    features: [
      "Tableau Server to Cloud Migration with zero downtime",
      "Tableau Next Implementation and configuration",
      "Custom dashboard development and optimization",
      "Tableau Accelerators for rapid deployment",
      "Performance tuning and scalability enhancement"
    ],
    benefits: [
      "Reduce migration time by 60%",
      "Ensure 99.9% data accuracy",
      "Maintain business continuity",
      "Future-proof your analytics"
    ],
    link: "/services/tableau"
  },
  {
    id: "power-bi",
    name: "Power BI",
    icon: <img src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="powerbi" />,
    description: "Transform your data visualization strategy...",
    features: [
      "Power Platform integration and optimization",
      "Microsoft Fabric migration and setup",
      "Advanced report development and automation",
      "DAX formula optimization for performance",
      "Comprehensive training and ongoing support"
    ],
    benefits: [
      "Improve report performance by 75%",
      "Streamline data workflows",
      "Enable self-service analytics",
      "Integrate with Microsoft ecosystem"
    ],
    link: "/services/power-bi"
  },
  {
    id: "salesforce",
    name: "Salesforce Consulting",
    icon: <img src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-salesforces-an-american-cloud-based-and-crm-software-company-logo-color-tal-revivo.png" alt="salesforce consulting" />,
    description: "Maximize your Salesforce Consulting investment...",
    features: [
      "Salesforce Consulting Data Cloud implementation and integration",
      "Agentforce Implementation Services AI agents deployment and customization",
      "CRM optimization and workflow automation",
      "Custom Salesforce Consulting app development",
      "Salesforce Einstein AI integration and training"
    ],
    benefits: [
      "Increase sales productivity by 40%",
      "Automate 80% of routine tasks",
      "Improve customer insights",
      "Scale operations efficiently"
    ],
    link: "/services/salesforce"
  },
  {
    id: "snowflake",
    name: "Snowflake",
    icon: "❄️",
    description: "Build a robust, scalable data platform...",
    features: [
      "Enterprise data warehouse design and implementation",
      "Performance optimization and cost management",
      "Data governance and security framework setup",
      "ETL/ELT pipeline development and automation",
      "Native integration with leading BI platforms"
    ],
    benefits: [
      "Reduce data processing costs by 50%",
      "Achieve near-infinite scalability",
      "Ensure enterprise-grade security",
      "Enable real-time analytics"
    ],
    link: "/services/snowflake"
  },
  {
    id: "ai-consulting",
    name: "AI Consulting",
    icon: "🧠",
    description: "Navigate your AI transformation journey...",
    features: [
      "Comprehensive AI readiness assessment",
      "Strategic AI roadmap development and planning",
      "Proof of concept design and implementation",
      "Enterprise AI architecture and solution design",
      "AI adoption change management and training"
    ],
    benefits: [
      "Accelerate AI adoption by 3x",
      "Reduce implementation risks",
      "Ensure strategic alignment",
      "Drive measurable ROI"
    ],
    link: "/services/ai-consulting"
  }
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) mainControls.start("visible");
  }, [isInView]);

  return (
    <section className="py-[3%] bg-gradient-to-br from-sky-50 via-white to-indigo-50">
      <div className="main-container">
        <motion.div
          ref={ref}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { delayChildren: 0.2, staggerChildren: 0.1 }
            }
          }}
          initial="hidden"
          animate={mainControls}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Expert services across <br />
            <span className="text-blue-600">Leading Platforms</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive implementation, migration, and optimization services designed to maximize your technology investments and accelerate digital transformation.
          </motion.p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="tableau" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8">
              {services.map((service) => (
                <TabsTrigger 
                  key={service.id}
                  value={service.id}
                  className="flex items-center space-x-2 px-4 py-2   data-[state=active]:bg-blue-600 data-[state=active]:text-white text-blue-700  hover:bg-blue-100 transition"
                >
                  <span className="w-5 h-5">{typeof service.icon === "string" ? service.icon : service.icon}</span>
                  <span className="text-sm font-medium">{service.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {services.map((service) => (
              <TabsContent key={service.id} value={service.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                  <div className="grid lg:grid-cols-12">
                    {/* Left: Content */}
                    <div className="lg:col-span-8 p-8 lg:p-12 space-y-8">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-blue-100 rounded-xl">
                            {typeof service.icon === "string" ? (
                              <span className="text-2xl">{service.icon}</span>
                            ) : (
                              React.cloneElement(service.icon, { className: "w-8 h-8 object-contain" })
                            )}
                          </div>
                          <h3 className="text-3xl font-bold text-gray-900">{service.name} Services</h3>
                        </div>
                        <p className="text-lg text-gray-600">{service.description}</p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Services</h4>
                          <ul className="space-y-3">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start space-x-3">
                                <CheckCircle className="h-5 w-5 text-blue-600 mt-1" />
                                <span className="text-gray-700 text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                          <ul className="space-y-3">
                            {service.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start space-x-3">
                                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-1">
                                  <div className="w-2 h-2 bg-green-600 rounded-full" />
                                </div>
                                <span className="text-gray-700 text-sm">{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-6">
                        <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition">
                          <Link to={service.link}>
                            Explore {service.name} Services <ArrowRight className="ml-2 h-5 w-5" />
                          </Link>
                        </Button>
                      </div>
                    </div>

                    {/* Right: Visual CTA */}
                    <div className="lg:col-span-4 bg-gradient-to-tr from-blue-100 via-white to-blue-50 p-8 lg:p-12 flex items-center justify-center">
                      <div className="text-center space-y-6">
                        <div className="w-24 h-24 bg-white rounded-2xl shadow flex items-center justify-center mx-auto">
                          {typeof service.icon === "string" ? (
                            <span className="text-4xl">{service.icon}</span>
                          ) : (
                            React.cloneElement(service.icon, { className: "w-12 h-12 object-contain" })
                          )}
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xl font-semibold text-gray-900">Ready to Transform?</h4>
                          <p className="text-gray-600">Let’s discuss your {service.name} journey</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="bg-white rounded-lg p-3 shadow-sm">
                            <div className="font-semibold text-blue-600">Enterprise</div>
                            <div className="text-gray-600">Ready</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 shadow-sm">
                            <div className="font-semibold text-green-600">24/7</div>
                            <div className="text-gray-600">Support</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Services;
