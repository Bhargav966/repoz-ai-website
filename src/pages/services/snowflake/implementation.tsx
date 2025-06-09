import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronLeft, Code } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Implementations = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const snowflakeData = {
    title: "Snowflake",
    href: "/services/snowflake",
    imageSrc: "/images/snowflake.svg",
    children: [
      { title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Code },
      { title: "Implementation", href: "/services/snowflake/implementation", icon: Code },
      // You might include other relevant children here if needed for navigation
    ],
  };

  const benefits = [
    "Expert guidance throughout the entire implementation lifecycle.",
    "Customized implementation plans tailored to your specific needs.",
    "Seamless integration with your existing data infrastructure.",
    "Minimized disruption to your ongoing business operations.",
    "Faster time-to-value with efficient implementation processes.",
    "Comprehensive training and knowledge transfer to your team.",
  ];

  // Directly define the description for Implementation
  const implementationDescription = "Our expert Snowflake implementation services ensure a smooth and efficient setup of your cloud data platform.";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-9xl mx-auto text-center">
              <motion.div
                {...fadeIn}
                className="flex justify-center items-center mb-4"
              >
               
              </motion.div>
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Snowflake Implementation
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Seamless <span className="text-blue-600">Snowflake</span> implementation services for your business
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced team provides end-to-end Snowflake implementation services, ensuring a successful deployment that meets your unique requirements and accelerates your data initiatives.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Button
                  
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                >
                 <Link to="/contact" > Schedule a Free Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/contact">
                    Contact Us for Implementation Solutions
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Single Service Detail */}
        <section className="py-16">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Implementation Service</h2>
              <p className="text-lg text-gray-600">
                {implementationDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key benefits of Snowflake</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how Snowflake's innovative architecture can revolutionize your data strategy and analytics capabilities.
              </p>
            </div>

            <Tabs defaultValue="planning" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="planning" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Strategic Planning</TabsTrigger>
                <TabsTrigger value="configuration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Setup & Configuration</TabsTrigger>
                <TabsTrigger value="migration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Data Migration</TabsTrigger>
                <TabsTrigger value="integration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">System Integration</TabsTrigger>
              </TabsList>

              {["planning", "configuration", "migration", "integration"].map((implementationPhase) => (
                <TabsContent key={implementationPhase} value={implementationPhase}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Our {implementationPhase.charAt(0).toUpperCase() + implementationPhase.slice(1)} Approach</h3>
                        <p className="text-gray-600 mb-6">
                          {implementationPhase === "planning" && "We work with you to define a clear implementation roadmap, aligning with your business objectives and technical landscape."}
                          {implementationPhase === "configuration" && "Our experts handle the complete setup and configuration of your Snowflake environment, ensuring optimal performance and security."}
                          {implementationPhase === "migration" && "We securely migrate your data from various sources to Snowflake, minimizing downtime and ensuring data integrity."}
                          {implementationPhase === "integration" && "We integrate Snowflake with your existing applications and workflows, enabling seamless data flow and analysis."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            implementationPhase === "planning" ? "Requirement Gathering & Analysis" :
                              implementationPhase === "configuration" ? "Environment Provisioning" :
                                implementationPhase === "migration" ? "Data Extraction & Transformation" :
                                  "API Integrations",

                            implementationPhase === "planning" ? "Solution Architecture Design" :
                              implementationPhase === "configuration" ? "Security Configuration" :
                                implementationPhase === "migration" ? "Data Loading & Validation" :
                                  "ETL/ELT Pipeline Setup",

                            implementationPhase === "planning" ? "Implementation Roadmap Development" :
                              implementationPhase === "configuration" ? "User & Role Management" :
                                implementationPhase === "migration" ? "Historical Data Migration" :
                                  "Real-time Data Integration",

                            "Best Practices Implementation",
                            "Performance Optimization",
                            "Comprehensive Documentation",
                          ].map((feature, index) => (
                            <div key={index} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                        <div className="w-full h-64 bg-white rounded-lg shadow-sm flex items-center justify-center">
                          <Code className="h-20 w-20 text-repoz-blue opacity-70" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block bg-repoz-light-blue text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                  Benefits
                </span>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  Why choose our Snowflake Implementation Services?
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                      <p className="text-gray-600">{benefit}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-8"
              >
                <div className="mb-6">
                  <img
                    src="https://www.sigmoid.com/wp-content/uploads/2023/04/Best-practices-for-snowflake-implementation.jpg"
                    alt="Snowflake platform"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready for a seamless Snowflake implementation?</h3>
                  <p className="text-gray-600 mb-4">
                    Our certified Snowflake experts are ready to guide you through every step of the implementation process, ensuring a successful outcome for your business.
                  </p>
                  <Button
                                    
                                    size="lg"
                                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                                       hover:from-[#0056b3] hover:to-[#007BFF]
                                                       transition-all text-white font-medium
                                                       shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                                       rounded-full px-6 py-3"
                                  >
                                   <Link to="/contact" > Schedule a Free Consultation</Link>
                                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Snowflake Implementation Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured and proven methodology to ensure successful Snowflake implementations tailored to your specific needs.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Planning",
                  description: "We begin by understanding your business goals, data landscape, and specific implementation requirements to create a tailored plan.",
                },
                {
                  step: "Environment Setup & Configuration",
                  description: "Our team expertly sets up and configures your Snowflake environment, ensuring optimal performance, security, and governance.",
                },
                {
                  step: "Data Migration & Integration",
                  description: "We securely migrate your data from various sources and integrate it seamlessly with Snowflake using industry best practices.",
                },
                {
                  step: "Testing & Validation",
                  description: "Rigorous testing and validation are performed to ensure the implemented solution meets your expectations and operates flawlessly.",
                },
                {
                  step: "Deployment & Go-Live",
                  description: "We manage the deployment process and ensure a smooth transition to your new Snowflake environment with minimal disruption.",
                },
                {
                  step: "Training & Support",
                  description: "We provide comprehensive training to your team and offer ongoing support to ensure successful adoption and continuous improvement.",
                },
              ].map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-repoz-blue text-white flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    {index < 5 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-repoz-blue bg-opacity-30 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="glass-card rounded-xl p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">{phase.step}</h3>
                    <p className="text-gray-600">{phase.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready for a successful Snowflake Implementation?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Our implementation experts are here to help you get started with Snowflake and unlock its full potential for your data needs.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Book a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Meeting Form Modal */}
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
    </div>
  );
};

export default Implementations;