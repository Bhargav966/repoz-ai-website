import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight, Table2, Cloud, ExternalLink, Link2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SAPIntegration = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const integrationData = {
    title: "SAP Integration",
    href: "/services/sap/integration",
    icon: ExternalLink,
    children: [
      { title: "SAP PI/PO Integration", href: "/services/sap/integration/pi-po", icon: Link2 },
      { title: "API Management", href: "/services/sap/integration/api-management", icon: Code },
      { title: "Cloud Integration", href: "/services/sap/integration/cloud", icon: Cloud }
    ],
    imageSrc: "/images/sap-integration.svg" // You might need a specific image for this
  };

  const benefits = [
    "Seamlessly connect SAP with your existing applications and systems.",
    "Ensure real-time data synchronization across your enterprise.",
    "Improve business process efficiency through automated workflows.",
    "Enhance data accuracy and consistency across integrated platforms.",
    "Gain a holistic view of your business operations.",
    "Reduce integration complexities and costs.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-7xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                SAP Integration Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Connect Your Enterprise with Seamless <span className="text-blue-600">SAP Integration</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert SAP integration services help you connect your SAP systems with other critical business applications for a unified and efficient IT landscape.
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
                  <Link  to="/Contact">
                    Learn More About Our SAP Integration Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore Our SAP Integration Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive range of SAP integration services to connect your systems and streamline your business processes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {integrationData.children.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    <service.icon className="h-6 w-6 text-repoz-blue" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600 mb-6">
                    {service.title === "SAP PI/PO Integration" && "Leverage SAP Process Integration (PI) and Process Orchestration (PO) for robust middleware capabilities."}
                    {service.title === "API Management" && "Securely expose and manage your SAP and non-SAP APIs to enable seamless data exchange and integration."}
                    {service.title === "Cloud Integration" && "Connect your on-premise SAP systems with cloud applications and services using SAP Integration Suite."}
                  </p>
                  
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Benefits of SAP Integration</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Integrate your SAP environment with other critical systems to unlock new levels of efficiency and insight.
              </p>
            </div>

            <Tabs defaultValue="dataSynchronization" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="dataSynchronization" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Data Synchronization</TabsTrigger>
                <TabsTrigger value="processAutomation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Process Automation</TabsTrigger>
                <TabsTrigger value="enhancedVisibility" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Enhanced Visibility</TabsTrigger>
                <TabsTrigger value="improvedEfficiency" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Improved Efficiency</TabsTrigger>
              </TabsList>

              {["dataSynchronization", "processAutomation", "enhancedVisibility", "improvedEfficiency"].map((benefitArea) => (
                <TabsContent key={benefitArea} value={benefitArea}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Unlock Business Value with SAP Integration for {benefitArea.charAt(0).toUpperCase() + benefitArea.slice(1).replace(/([A-Z])/g, ' $1').trim()}</h3>
                        <p className="text-gray-600 mb-6">
                          {benefitArea === "dataSynchronization" && "Ensure consistent and up-to-date data across all your integrated SAP and non-SAP systems."}
                          {benefitArea === "processAutomation" && "Automate key business processes that span across multiple systems, reducing manual effort and errors."}
                          {benefitArea === "enhancedVisibility" && "Gain a comprehensive view of your business operations by integrating data from various sources into a unified platform."}
                          {benefitArea === "improvedEfficiency" && "Streamline workflows and optimize resource utilization by connecting disparate systems and eliminating data silos."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefitArea === "dataSynchronization" ? "Real-time Data Replication" :
                              benefitArea === "processAutomation" ? "Workflow Orchestration" :
                                benefitArea === "enhancedVisibility" ? "Unified Reporting" :
                                  "Automated Data Exchange",

                            benefitArea === "dataSynchronization" ? "Master Data Management" :
                              benefitArea === "processAutomation" ? "API-led Integration" :
                                benefitArea === "enhancedVisibility" ? "Cross-System Dashboards" :
                                  "Reduced Manual Intervention",

                            benefitArea === "dataSynchronization" ? "Data Consistency Checks" :
                              benefitArea === "processAutomation" ? "Event-Driven Architecture" :
                                benefitArea === "enhancedVisibility" ? "Single Source of Truth" :
                                  "Faster Decision Making",

                            "Improved Data Accuracy",
                            "Reduced Operational Costs",
                            "Enhanced Customer Experience",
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
                          <ExternalLink className="h-20 w-20 text-repoz-blue opacity-70" />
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
                  Why Choose Our SAP Integration Services?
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
                    src={integrationData.imageSrc}
                    alt="SAP Integration platform"
                    className="rounded-lg w-full object-contain h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to connect your enterprise with SAP?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced SAP integration consultants are here to help you build a seamless and efficient connected ecosystem.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our SAP Integration Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a proven methodology to deliver successful and robust SAP integration solutions.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Understand Your Integration Needs",
                  description: "We start by thoroughly understanding your current system landscape, integration requirements, and business objectives.",
                },
                {
                  step: "Integration Strategy and Planning",
                  description: "Our experts develop a comprehensive integration strategy and plan tailored to your specific needs and IT environment.",
                },
                {
                  step: "Solution Design and Architecture",
                  description: "We design a robust and scalable integration architecture using the appropriate SAP and non-SAP integration technologies.",
                },
                {
                  step: "Development and Configuration",
                  description: "Our team develops and configures the integration interfaces and mappings according to the agreed-upon design.",
                },
                {
                  step: "Testing and Validation",
                  description: "We conduct rigorous testing to ensure the integration solutions function as expected and meet your business requirements.",
                },
                {
                  step: "Deployment and Go-Live",
                  description: "We manage the deployment of the integration solutions and ensure a smooth transition to the new integrated environment.",
                },
                {
                  step: "Monitoring and Support",
                  description: "We provide ongoing monitoring and support to ensure the stability and performance of your integrated systems.",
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
                    {index < 6 && (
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
              <h2 className="text-3xl font-bold mb-6">Ready to Connect Your Systems with SAP Integration?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our SAP integration experts to discuss your specific needs and learn how we can help you build a truly integrated enterprise.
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

export default SAPIntegration;