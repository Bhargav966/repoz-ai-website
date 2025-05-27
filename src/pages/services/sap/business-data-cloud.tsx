import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight, Table2, Cloud, ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SAPBusinessDataCloud = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const businessDataCloudData = {
    title: "SAP Business Data Cloud",
    href: "/services/sap/business-data-cloud",
    icon: Cloud,
    children: [
      { title: "Data Management", href: "/services/sap/business-data-cloud/data-management", icon: Database },
      { title: "Analytics", href: "/services/sap/business-data-cloud/analytics", icon: BarChart3 },
      { title: "Application Development", href: "/services/sap/business-data-cloud/application-development", icon: Code }
    ],
    imageSrc: "/images/sap-business-data-cloud.svg" // You might need a specific image for this
  };

  const benefits = [
    "Scalable and flexible cloud infrastructure for your SAP data.",
    "Real-time data access and processing for faster insights.",
    "Simplified data management and governance in the cloud.",
    "Enhanced collaboration and data sharing across your organization.",
    "Reduced IT costs and complexity with a managed cloud service.",
    "Future-proof your SAP landscape with the latest cloud innovations.",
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
                SAP Business Data Cloud Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock the Power of Your Data with <span className="text-blue-600">SAP</span> Business Data Cloud
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert SAP Business Data Cloud services help you leverage SAP's cutting-edge cloud platform to manage, analyze, and innovate with your data.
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
                    Learn More About Our SAP Business Data Cloud Expertise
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore Our SAP Business Data Cloud Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of services for SAP Business Data Cloud to help you harness its full potential.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {businessDataCloudData.children.map((service, index) => (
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
                    {service.title === "Data Management" && "Efficiently manage, integrate, and govern your data assets in the SAP Business Data Cloud environment."}
                    {service.title === "Analytics" && "Leverage advanced analytics and business intelligence tools within SAP Business Data Cloud to gain valuable insights."}
                    {service.title === "Application Development" && "Build and deploy innovative applications on the SAP Business Data Cloud platform to extend your business capabilities."}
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Benefits of SAP Business Data Cloud</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Unlock the advantages of SAP's modern data platform for enhanced agility and innovation.
              </p>
            </div>

            <Tabs defaultValue="scalability" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="scalability" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Scalability & Flexibility</TabsTrigger>
                <TabsTrigger value="realTimeInsights" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Real-Time Insights</TabsTrigger>
                <TabsTrigger value="simplifiedManagement" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Simplified Management</TabsTrigger>
                <TabsTrigger value="innovationPlatform" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Innovation Platform</TabsTrigger>
              </TabsList>

              {["scalability", "realTimeInsights", "simplifiedManagement", "innovationPlatform"].map((benefitArea) => (
                <TabsContent key={benefitArea} value={benefitArea}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Empower Your Data with SAP Business Data Cloud for {benefitArea.charAt(0).toUpperCase() + benefitArea.slice(1).replace(/([A-Z])/g, ' $1').trim()}</h3>
                        <p className="text-gray-600 mb-6">
                          {benefitArea === "scalability" && "Scale your data infrastructure effortlessly to meet growing business demands with SAP's flexible cloud environment."}
                          {benefitArea === "realTimeInsights" && "Access and analyze your data in real-time, enabling faster decision-making and improved business outcomes."}
                          {benefitArea === "simplifiedManagement" && "Reduce the complexity of data management with SAP's integrated cloud services, freeing up your IT resources."}
                          {benefitArea === "innovationPlatform" && "Leverage SAP Business Data Cloud as a foundation for building innovative applications and driving digital transformation."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefitArea === "scalability" ? "Elastic Resource Allocation" :
                              benefitArea === "realTimeInsights" ? "In-Memory Data Processing" :
                                benefitArea === "simplifiedManagement" ? "Automated Data Pipelines" :
                                  "Low-Code/No-Code Development Tools",

                            benefitArea === "scalability" ? "Pay-as-you-go Pricing" :
                              benefitArea === "realTimeInsights" ? "Live Business Intelligence" :
                                benefitArea === "simplifiedManagement" ? "Centralized Data Governance" :
                                  "Integration with SAP Ecosystem",

                            benefitArea === "scalability" ? "Global Availability" :
                              benefitArea === "realTimeInsights" ? "Actionable Analytics" :
                                benefitArea === "simplifiedManagement" ? "Managed Security and Compliance" :
                                  "Extensibility and Openness",

                            "Enhanced Data Security",
                            "Improved Data Quality",
                            "Faster Time to Value",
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
                          <Cloud className="h-20 w-20 text-repoz-blue opacity-70" />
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
                  Why Choose Our SAP Business Data Cloud Services?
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
                    src={businessDataCloudData.imageSrc}
                    alt="SAP Business Data Cloud platform"
                    className="rounded-lg w-full object-contain h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to transform your data landscape with SAP?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced consultants are here to guide you through the adoption and optimization of SAP Business Data Cloud for your unique business needs.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our SAP Business Data Cloud Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured approach to ensure successful implementation and adoption of SAP Business Data Cloud.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Understand Your Data Needs",
                  description: "We begin by understanding your data volume, variety, velocity, and specific business requirements for data in the cloud.",
                },
                {
                  step: "Cloud Readiness Assessment",
                  description: "Our experts assess your current infrastructure and readiness for migrating to the SAP Business Data Cloud.",
                },
                {
                  step: "Solution Design and Planning",
                  description: "We design a tailored SAP Business Data Cloud solution architecture that aligns with your business objectives and data strategy.",
                },
                {
                  step: "Implementation and Migration",
                  description: "We handle the seamless implementation and migration of your data and applications to the SAP Business Data Cloud platform.",
                },
                {
                  step: "Data Integration and Governance",
                  description: "We ensure proper integration of your data sources and establish robust data governance policies within the cloud environment.",
                },
                {
                  step: "Analytics and Application Enablement",
                  description: "We help you leverage the analytics capabilities and enable application development on the SAP Business Data Cloud.",
                },
                {
                  step: "Ongoing Support and Optimization",
                  description: "We provide continuous support, monitoring, and optimization to ensure your SAP Business Data Cloud environment performs optimally.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to Embrace SAP Business Data Cloud?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our experts to explore how SAP Business Data Cloud can revolutionize your data management and analytics capabilities.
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

export default SAPBusinessDataCloud;