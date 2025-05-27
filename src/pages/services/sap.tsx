import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight, Table2, Cloud, ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Sap = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const sapConsultingData = {
    title: "SAP",
    href: "/services/sap",
    icon: Table2,
    children: [
      { title: "SAP Business Data Cloud", href: "/services/sap/business-data-cloud", icon: Cloud },
      { title: "Integration", href: "/services/sap/integration", icon: ExternalLink },
      { title: "Consulting", href: "/services/sap/consulting", icon: Briefcase }
    ],
    imageSrc: "/images/sap.svg"
  };

  const benefits = [
    "Optimize your business processes with SAP best practices.",
    "Implement and configure SAP solutions tailored to your industry.",
    "Integrate SAP with your existing systems for seamless data flow.",
    "Gain real-time insights and improve decision-making with SAP analytics.",
    "Enhance efficiency and reduce operational costs with SAP automation.",
    "Ensure data security and compliance with SAP's robust features.",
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
                SAP Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Empower Your Business with Expert <span className="text-blue-600">SAP Consulting</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert SAP consulting services help you leverage SAP technologies to streamline operations, improve efficiency, and drive business growth.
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
                    Learn More About Our SAP Consulting Expertise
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore Our SAP Consulting Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of SAP consulting services to guide you through every stage of your SAP journey.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sapConsultingData.children.map((service, index) => (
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
                    {service.title === "SAP Business Data Cloud" && "Harness the power of SAP's cloud solutions for data management, analytics, and application development."}
                    {service.title === "Integration" && "Seamlessly connect your SAP systems with other enterprise applications and data sources for enhanced efficiency."}
                    {service.title === "Consulting" && "Benefit from our expert guidance on SAP strategy, implementation, optimization, and support."}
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Benefits of SAP Consulting</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Unlock the transformative potential of SAP for your business with our expert consulting services.
              </p>
            </div>

            <Tabs defaultValue="processOptimization" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="processOptimization" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Process Optimization</TabsTrigger>
                <TabsTrigger value="systemIntegration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">System Integration</TabsTrigger>
                <TabsTrigger value="dataAnalytics" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Data Analytics</TabsTrigger>
                <TabsTrigger value="customDevelopment" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Custom Development</TabsTrigger>
              </TabsList>

              {["processOptimization", "systemIntegration", "dataAnalytics", "customDevelopment"].map((benefitArea) => (
                <TabsContent key={benefitArea} value={benefitArea}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Empower Your Business with SAP {benefitArea.charAt(0).toUpperCase() + benefitArea.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {benefitArea === "processOptimization" && "Streamline your core business processes, eliminate bottlenecks, and improve overall efficiency with SAP solutions."}
                          {benefitArea === "systemIntegration" && "Connect your SAP environment with other critical business applications for a unified and efficient IT landscape."}
                          {benefitArea === "dataAnalytics" && "Leverage SAP's powerful analytics tools to gain actionable insights from your data and make informed business decisions."}
                          {benefitArea === "customDevelopment" && "Develop bespoke SAP applications and extensions to meet your unique business requirements and gain a competitive edge."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefitArea === "processOptimization" ? "Business Process Re-engineering" :
                              benefitArea === "systemIntegration" ? "SAP PI/PO Integration" :
                                benefitArea === "dataAnalytics" ? "SAP BusinessObjects" :
                                  "ABAP Development",

                            benefitArea === "processOptimization" ? "Workflow Automation" :
                              benefitArea === "systemIntegration" ? "API Management" :
                                benefitArea === "dataAnalytics" ? "SAP HANA Analytics" :
                                  "Fiori App Development",

                            benefitArea === "processOptimization" ? "SAP S/4HANA Implementation" :
                              benefitArea === "systemIntegration" ? "Cloud Integration Services" :
                                benefitArea === "dataAnalytics" ? "Predictive Analytics" :
                                  "Enhancement Development",

                            "Improved Agility and Scalability",
                            "Enhanced Data Accuracy",
                            "Better Regulatory Compliance",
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
                          <Table2 className="h-20 w-20 text-repoz-blue opacity-70" />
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
                  Why Choose Our SAP Consulting Services?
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
                    src={sapConsultingData.imageSrc}
                    alt="SAP Consulting platform"
                    className="rounded-lg w-full object-contain h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to optimize your business with SAP?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced SAP consultants are here to guide you through the complexities of SAP and help you achieve your business objectives.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our SAP Consulting Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a client-centric and results-oriented approach to deliver impactful SAP consulting services.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Understand Your Business Needs",
                  description: "We start by understanding your unique business requirements, processes, and challenges related to SAP.",
                },
                {
                  step: "SAP Solution Assessment",
                  description: "Our experts assess your current IT landscape and recommend the most suitable SAP solutions for your business goals.",
                },
                {
                  step: "Implementation and Configuration",
                  description: "We provide end-to-end SAP implementation and configuration services, ensuring a smooth and efficient deployment.",
                },
                {
                  step: "Customization and Development",
                  description: "We tailor SAP solutions to your specific needs through custom development and enhancements.",
                },
                {
                  step: "Integration and Data Migration",
                  description: "We ensure seamless integration of SAP with your existing systems and handle data migration with precision.",
                },
                {
                  step: "Training and Support",
                  description: "We offer comprehensive training to your users and provide ongoing support to maximize your SAP investment.",
                },
                {
                  step: "Optimization and Upgrades",
                  description: "We help you optimize your SAP environment for peak performance and manage system upgrades effectively.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to Optimize Your Business with SAP?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our SAP consulting experts to discuss your specific needs and learn how we can help you leverage the power of SAP technologies.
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

export default Sap;