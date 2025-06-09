import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Cloud, Briefcase, UserCog } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Salesforce = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Data Cloud",
      description: "Unify and harmonize all your customer data on one platform with Salesforce Data Cloud.",
      icon: <Database className="h-6 w-6 text-repoz-blue" />,
      link: "/services/salesforce/data-cloud",
    },
    {
      title: "Agentforce",
      description: "Empower your agents with the tools and insights they need to deliver exceptional service experiences.",
      icon: <UserCog className="h-6 w-6 text-repoz-blue" />,
      link: "/services/salesforce/agentforce",
    },
    {
      title: "Consulting",
      description: "Leverage our Salesforce expertise to optimize your implementation, integration, and overall strategy.",
      icon: <Briefcase className="h-6 w-6 text-repoz-blue" />,
      link: "/services/salesforce/consulting",
    },
  ];

  const benefits = [
    "Drive deeper customer relationships and engagement.",
    "Gain a 360-degree view of your customer data.",
    "Automate processes and improve operational efficiency.",
    "Enhance sales productivity and accelerate growth.",
    "Deliver personalized and connected customer experiences.",
    "Scale your business with a flexible and robust platform.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-5xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Salesforce Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock the full potential of <span className="text-blue-600">Salesforce</span> for your business
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert salesforce services help you leverage the power of the platform to connect with your customers in a whole new way and drive business success.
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
                    Learn More About Our Salesforce Expertise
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore our Salesforce services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a focused range of salesforce services to help you achieve your specific business objectives.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key benefits of Salesforce</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how salesforce can transform your business operations and customer interactions.
              </p>
            </div>

            <Tabs defaultValue="crm" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="crm" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Customer Relationship Management (CRM)</TabsTrigger>
                <TabsTrigger value="automation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Sales & Marketing Automation</TabsTrigger>
                <TabsTrigger value="analytics" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Data & Analytics</TabsTrigger>
                <TabsTrigger value="cloud" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Cloud-Based Platform</TabsTrigger>
              </TabsList>

              {["crm", "automation", "analytics", "cloud"].map((benefitArea) => (
                <TabsContent key={benefitArea} value={benefitArea}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black ">Empower your business with Salesforce {benefitArea === "crm" ? benefitArea.toUpperCase() : benefitArea.charAt(0).toUpperCase() + benefitArea.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {benefitArea === "crm" && "Build stronger customer relationships, improve customer satisfaction, and drive loyalty with a unified CRM platform."}
                          {benefitArea === "automation" && "Streamline your sales and marketing processes, automate repetitive tasks, and focus on strategic initiatives."}
                          {benefitArea === "analytics" && "Gain valuable insights from your data with powerful analytics tools and make data-driven decisions."}
                          {benefitArea === "cloud" && "Benefit from a secure, scalable, and accessible platform that allows your teams to work from anywhere."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefitArea === "crm" ? "Lead Management" :
                              benefitArea === "automation" ? "Workflow Automation" :
                                benefitArea === "analytics" ? "Customizable Reports & Dashboards" :
                                  "Global Accessibility",

                            benefitArea === "crm" ? "Contact Management" :
                              benefitArea === "automation" ? "Email Marketing Integration" :
                                benefitArea === "analytics" ? "Real-time Data Visualization" :
                                  "Scalable Infrastructure",

                            benefitArea === "crm" ? "Opportunity Tracking" :
                              benefitArea === "automation" ? "Campaign Management" :
                                benefitArea === "analytics" ? "Predictive Analytics" :
                                  "Automatic Updates",

                            "Improved Collaboration",
                            "Enhanced Productivity",
                            "Personalized Experiences",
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
                  Why choose Salesforce for your business needs?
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
                    src="https://www.uneecops.com/wp-content/uploads/2024/05/Salesforce-Modules-social.png"
                    alt="Salesforce platform"
                    className="rounded-lg w-full object-contain h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to transform your business with Salesforce?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced Salesforce consultants are dedicated to helping you implement, customize, and optimize the platform to meet your unique requirements.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Salesforce implementation approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a proven methodology to ensure successful Salesforce implementations and deliver maximum value to your business.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Planning",
                  description: "We begin by understanding your business goals, processes, and requirements to develop a comprehensive Salesforce strategy.",
                },
                {
                  step: "Configuration & Customization",
                  description: "Our team configures and customizes your Salesforce environment to align with your specific needs and workflows.",
                },
                {
                  step: "Data Migration & Integration",
                  description: "We securely migrate your existing data to Salesforce and integrate it with other key business systems.",
                },
                {
                  step: "Testing & Validation",
                  description: "We conduct rigorous testing to ensure the stability, performance, and accuracy of your Salesforce implementation.",
                },
                {
                  step: "Deployment & Training",
                  description: "We deploy your customized Salesforce solution and provide thorough training to your users for seamless adoption.",
                },
                {
                  step: "Ongoing Support & Optimization",
                  description: "We offer continuous support and optimization services to help you maximize your investment in Salesforce.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to transform your customer relationships with Salesforce?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Salesforce experts to discuss your specific needs and learn how we can help you achieve your CRM goals.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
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

export default Salesforce;