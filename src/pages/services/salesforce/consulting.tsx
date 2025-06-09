import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Lightbulb, Puzzle, Settings, Rocket } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SalesforceConsulting = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const benefits = [
    "Gain expert guidance on your Salesforce strategy and roadmap.",
    "Optimize your Salesforce implementation for maximum ROI.",
    "Seamlessly integrate Salesforce with your existing systems.",
    "Develop custom Salesforce solutions tailored to your unique needs.",
    "Improve your team's Salesforce skills and adoption.",
    "Stay ahead of the curve with the latest Salesforce innovations.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Salesforce Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-repoz-soft-black mb-6"
              >
                Transform your business with expert Salesforce Consulting
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced Salesforce consultants provide strategic guidance and hands-on expertise to help you achieve your business objectives through the power of the Salesforce platform.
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
                    Learn More About Our Consulting Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Salesforce Consulting focus areas</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of Salesforce consulting services to address your specific business needs.
              </p>
            </div>

            <Tabs defaultValue="strategy" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="strategy" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Strategy & Roadmap</TabsTrigger>
                <TabsTrigger value="implementation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Implementation & Configuration</TabsTrigger>
                <TabsTrigger value="integration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Integration & Migration</TabsTrigger>
                <TabsTrigger value="optimization" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Optimization & Support</TabsTrigger>
              </TabsList>

              {["strategy", "implementation", "integration", "optimization"].map((area) => (
                <TabsContent key={area} value={area}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Expert Salesforce {area.charAt(0).toUpperCase() + area.slice(1)} Consulting</h3>
                        <p className="text-gray-600 mb-6">
                          {area === "strategy" && "Develop a clear vision and strategic roadmap for leveraging Salesforce to achieve your business goals. We help you identify the right solutions and features to maximize your investment."}
                          {area === "implementation" && "Our certified Salesforce consultants provide end-to-end implementation services, from initial setup and configuration to custom development and deployment. We ensure a smooth and successful rollout."}
                          {area === "integration" && "Seamlessly connect Salesforce with your other critical business systems, such as ERP, marketing automation platforms, and legacy applications. We handle data migration and ensure data integrity."}
                          {area === "optimization" && "Maximize the value of your existing Salesforce investment. We provide ongoing support, performance optimization, and guidance on adopting new features to keep your platform aligned with your evolving needs."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            area === "strategy" ? "Business Needs Assessment" :
                              area === "implementation" ? "Custom Object & Field Creation" :
                                area === "integration" ? "API Integration" :
                                  "Performance Audits",

                            area === "strategy" ? "Solution Design & Architecture" :
                              area === "implementation" ? "Workflow Automation" :
                                area === "integration" ? "Data Mapping & Migration" :
                                  "User Training & Documentation",

                            area === "strategy" ? "Platform Selection Guidance" :
                              area === "implementation" ? "User Interface Customization" :
                                area === "integration" ? "Third-Party App Integration" :
                                  "Ongoing Support & Maintenance",

                            "Experienced & Certified Consultants",
                            "Tailored Solutions",
                            "Proven Methodologies",
                          ].map((item, index) => (
                            <div key={index} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                              <span className="text-gray-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                        <div className="w-full h-64 bg-white rounded-lg shadow-sm flex items-center justify-center">
                          {area === "strategy" && <Lightbulb className="h-20 w-20 text-repoz-blue opacity-70" />}
                          {area === "implementation" && <Puzzle className="h-20 w-20 text-repoz-blue opacity-70" />}
                          {area === "integration" && <Settings className="h-20 w-20 text-repoz-blue opacity-70" />}
                          {area === "optimization" && <Rocket className="h-20 w-20 text-repoz-blue opacity-70" />}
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
                  Why partner with us for your Salesforce Consulting needs?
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
                    src="https://plumlogix.com/wp-content/uploads/2025/04/What-Does-a-Salesforce-Consultant-Do-Roles-Benefits-Costs-Explained.png"
                    alt="Salesforce consulting expertise"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to unlock the full potential of Salesforce for your business?</h3>
                  <p className="text-gray-600 mb-4">
                    Our team of certified Salesforce consultants is dedicated to providing you with the expertise and support you need to achieve your CRM and business objectives.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                              hover:from-[#0056b3] hover:to-[#007BFF]
                              transition-all text-white font-medium
                              shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                              rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Schedule a Consulting Session</Link>
                    <ArrowRight className="ml-2 h-5 w-5" />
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Salesforce Consulting engagement process</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured and collaborative approach to ensure successful Salesforce consulting engagements and deliver measurable results.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Assessment",
                  description: "We start by understanding your business goals, challenges, and current Salesforce environment to define the scope of the engagement.",
                },
                {
                  step: "Solution Design & Planning",
                  description: "Based on the assessment, we design a tailored Salesforce solution and develop a detailed project plan with clear milestones and timelines.",
                },
                {
                  step: "Implementation & Configuration",
                  description: "Our consultants configure and customize your Salesforce platform, ensuring it aligns perfectly with your business processes and requirements.",
                },
                {
                  step: "Integration & Data Migration",
                  description: "We seamlessly integrate Salesforce with your other systems and securely migrate your data, ensuring data accuracy and consistency.",
                },
                {
                  step: "Testing & Quality Assurance",
                  description: "We conduct rigorous testing to ensure the solution is robust, performs optimally, and meets all your requirements.",
                },
                {
                  step: "Deployment & Training",
                  description: "We deploy the solution to your production environment and provide comprehensive training to your team to ensure successful adoption.",
                },
                {
                  step: "Ongoing Support & Optimization",
                  description: "We offer continuous support and optimization services to help you maximize your investment in Salesforce and adapt to future needs.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to elevate your business with Salesforce Consulting?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our expert Salesforce consultants to discuss your specific challenges and discover how we can help you achieve your business objectives.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consulting Session</Link>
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

export default SalesforceConsulting;