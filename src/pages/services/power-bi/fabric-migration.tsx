import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Cloud, Database, Code, ArrowRightLeft, FileCode2, Rocket } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FabricMigration = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Migration Assessment",
      description: "Comprehensive analysis of your existing Power BI environment to determine the best migration strategy to Microsoft Fabric.",
      icon: <ArrowRightLeft className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-bi/fabric-migration/assessment",
    },
    {
      title: "Migration Planning",
      description: "Development of a detailed migration plan, including timelines, resource allocation, and risk mitigation strategies.",
      icon: <FileCode2 className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-bi/fabric-migration/planning",
    },
    {
      title: "Data Migration",
      description: "Secure and efficient migration of your Power BI datasets, reports, and dashboards to the Microsoft Fabric platform.",
      icon: <Database className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-bi/fabric-migration/data-migration",
    },
    {
      title: "Workspace Configuration",
      description: "Setup and configuration of your Microsoft Fabric workspaces to optimize performance and collaboration.",
      icon: <Cloud className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-bi/fabric-migration/workspace-configuration",
    },
    {
      title: "Security and Governance Setup",
      description: "Implementation of robust security measures and governance policies within your new Microsoft Fabric environment.",
      icon: <Code className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-bi/fabric-migration/security",
    },
    {
      title: "Post-Migration Support",
      description: "Ongoing support and optimization services to ensure a smooth transition and maximize the benefits of Microsoft Fabric.",
      icon: <Rocket className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-bi/fabric-migration/support",
    },
  ];

  const benefits = [
    "Unified analytics platform for all your data needs.",
    "Simplified data management and governance.",
    "Enhanced performance and scalability for large datasets.",
    "Cost optimization through a consolidated service.",
    "Improved collaboration and data sharing capabilities.",
    "Access to the latest Microsoft analytics innovations.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-8xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Fabric Migration Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className=" md:text-7xl font-bold text-repoz-soft-black mb-6 w-auto  "
              >
                Seamlessly Migrate to <span className="text-blue-600">Microsoft Fabric</span> for a Unified Analytics Experience
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert migration services ensure a smooth and efficient transition of your existing Power BI infrastructure to the modern Microsoft Fabric platform.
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
                  <Link  to="/services/tableau/gallery">
                    View Tableau Gallery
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Fabric Migration Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of services to guide you through every step of your migration journey to Microsoft Fabric.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Benefits of Migrating to Microsoft Fabric</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the advantages of modernizing your analytics infrastructure with Microsoft Fabric.
              </p>
            </div>

            <Tabs defaultValue="unified" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="unified" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Unified Platform</TabsTrigger>
                <TabsTrigger value="performance" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Enhanced Performance</TabsTrigger>
                <TabsTrigger value="cost" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Cost Efficiency</TabsTrigger>
                <TabsTrigger value="innovation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Latest Innovations</TabsTrigger>
              </TabsList>

              {["unified", "performance", "cost", "innovation"].map((benefit) => (
                <TabsContent key={benefit} value={benefit}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Microsoft Fabric offers a {benefit.charAt(0).toUpperCase() + benefit.slice(1)} Experience</h3>
                        <p className="text-gray-600 mb-6">
                          {benefit === "unified" && "Integrate data engineering, data science, and business intelligence into a single, collaborative environment."}
                          {benefit === "performance" && "Leverage advanced architecture for faster data processing and improved query performance."}
                          {benefit === "cost" && "Reduce infrastructure costs and optimize resource utilization with a fully managed service."}
                          {benefit === "innovation" && "Stay ahead with access to the newest features and updates in Microsoft's analytics ecosystem."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefit === "unified" ? "End-to-End Analytics" :
                              benefit === "performance" ? "Scalable Data Lake" :
                                benefit === "cost" ? "Serverless Architecture" :
                                  "Spark and Dataflow Gen2",

                            benefit === "unified" ? "Collaborative Workspaces" :
                              benefit === "performance" ? "Optimized Data Pipelines" :
                                benefit === "cost" ? "Pay-as-you-go Pricing" :
                                  "Real-time Analytics",

                            benefit === "unified" ? "Simplified Data Integration" :
                              benefit === "performance" ? "In-Memory Processing" :
                                benefit === "cost" ? "Reduced Operational Overhead" :
                                  "AI and Machine Learning Integration",

                            "Enhanced Security",
                            "Improved Data Governance",
                            "Modern User Interface",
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
                  Why Migrate to Microsoft Fabric with Our Expertise?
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
                    src="https://images.unsplash.com/photo-1673105778418-4938982c3a79?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Microsoft Fabric interface"
                    className="rounded-lg w-full object-cover h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to modernize your data analytics with Microsoft Fabric?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced team will ensure a smooth and successful migration, helping you unlock the full potential of Fabric.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Fabric Migration Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured approach to ensure a seamless and efficient migration to Microsoft Fabric.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery and Assessment",
                  description: "We analyze your current Power BI environment, data landscape, and business requirements to define the migration scope and strategy.",
                },
                {
                  step: "Planning and Preparation",
                  description: "We develop a detailed migration plan, including environment setup, data migration strategy, and cutover planning.",
                },
                {
                  step: "Environment Setup",
                  description: "We provision and configure your Microsoft Fabric environment, ensuring optimal setup for your needs.",
                },
                {
                  step: "Data and Object Migration",
                  description: "We securely migrate your Power BI datasets, reports, dashboards, and other relevant objects to the Fabric platform.",
                },
                {
                  step: "Testing and Validation",
                  description: "We conduct thorough testing to ensure data accuracy, report functionality, and overall system stability post-migration.",
                },
                {
                  step: "Deployment and Go-Live",
                  description: "We execute the migration plan, perform the final cutover, and ensure a smooth transition to your new Microsoft Fabric environment.",
                },
                {
                  step: "Post-Migration Support and Optimization",
                  description: "We provide ongoing support, monitoring, and optimization services to help you maximize the value of your Microsoft Fabric investment.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to Migrate to Microsoft Fabric?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Fabric migration experts to discuss your specific migration needs and get started on your journey to a unified analytics platform.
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

export default FabricMigration;