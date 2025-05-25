import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, UserCog, Headphones, MessageSquare, BookOpen, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Agentforces = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const benefits = [
    "Empower agents with a unified console for all interactions.",
    "Provide agents with the right knowledge at the right time.",
    "Automate routine tasks to increase agent productivity.",
    "Enable seamless omnichannel customer experiences.",
    "Gain insights into agent performance and customer satisfaction.",
    "Improve first-call resolution rates and reduce average handle time.",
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
                Salesforce Agentforce Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Elevate Your Service with <span className="text-blue-600">Salesforce Agentforce</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert Salesforce Agentforce services equip your support agents with the tools and insights they need to deliver exceptional customer experiences and drive satisfaction.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                            hover:from-[#0056b3] hover:to-[#007BFF]
                            transition-all text-white font-medium
                            shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                            rounded-full px-6 py-3"
                >
                  Schedule an Agentforce Consultation
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Learn More About Our Agentforce Expertise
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Features of Salesforce Agentforce</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the features of Salesforce Agentforce that empower your support team to excel.
              </p>
            </div>

            <Tabs defaultValue="console" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="console" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Unified Agent Console</TabsTrigger>
                <TabsTrigger value="knowledge" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Knowledge Base Integration</TabsTrigger>
                <TabsTrigger value="omnichannel" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Omnichannel Engagement</TabsTrigger>
                <TabsTrigger value="automation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Service Process Automation</TabsTrigger>
              </TabsList>

              {["console", "knowledge", "omnichannel", "automation"].map((feature) => (
                <TabsContent key={feature} value={feature}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Empowering Agents with Salesforce {feature.charAt(0).toUpperCase() + feature.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {feature === "console" && "Provide your agents with a single, intuitive interface to manage all customer interactions across different channels."}
                          {feature === "knowledge" && "Integrate a comprehensive knowledge base directly within the agent console, enabling quick access to relevant articles and solutions."}
                          {feature === "omnichannel" && "Enable agents to seamlessly handle customer inquiries across various channels like phone, email, chat, social media, and more."}
                          {feature === "automation" && "Automate repetitive tasks and workflows, such as case routing, escalation, and follow-ups, freeing up agents to focus on complex issues."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            feature === "console" ? "360-Degree Customer View" :
                              feature === "knowledge" ? "Article Recommendations" :
                                feature === "omnichannel" ? "Unified Queue Management" :
                                  "Automated Case Assignment",

                            feature === "console" ? "Customizable Layouts" :
                              feature === "knowledge" ? "Knowledge Article Creation Tools" :
                                feature === "omnichannel" ? "Real-time Agent Availability" :
                                  "Workflow Rules Engine",

                            feature === "console" ? "Integrated Communication Tools" :
                              feature === "knowledge" ? "Version Control" :
                                feature === "omnichannel" ? "Channel Prioritization" :
                                  "Intelligent Routing",

                            "Increased Agent Efficiency",
                            "Improved Customer Satisfaction",
                            "Faster Resolution Times",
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
                          {feature === "console" && <UserCog className="h-20 w-20 text-repoz-blue opacity-70" />}
                          {feature === "knowledge" && <BookOpen className="h-20 w-20 text-repoz-blue opacity-70" />}
                          {feature === "omnichannel" && <Headphones className="h-20 w-20 text-repoz-blue opacity-70" />}
                          {feature === "automation" && <Lightbulb className="h-20 w-20 text-repoz-blue opacity-70" />}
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
                  Why Choose Salesforce Agentforce for Your Support Team?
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
                    src="/images/salesforce.svg"
                    alt="Salesforce Agentforce platform"
                    className="rounded-lg w-full object-contain h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to empower your agents and transform your customer service?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced Salesforce consultants specialize in implementing and optimizing Agentforce to create efficient and effective support operations.
                  </p>
                  <Button
                    onClick={() => setIsMeetingFormOpen(true)}
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                              hover:from-[#0056b3] hover:to-[#007BFF]
                              transition-all text-white font-medium
                              shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                              rounded-full px-6 py-3"
                  >
                    Schedule an Agentforce Consultation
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Salesforce Agentforce Implementation Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a customer-centric approach to ensure your Salesforce Agentforce implementation aligns with your specific service goals and agent needs.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Service Strategy Assessment",
                  description: "We analyze your current service processes, identify pain points, and define your vision for an enhanced agent experience.",
                },
                {
                  step: "Agent Needs Analysis",
                  description: "We gather insights from your agents to understand their challenges and requirements for an effective support environment.",
                },
                {
                  step: "Platform Configuration & Customization",
                  description: "Our team configures and customizes the Agentforce console, knowledge base, and omnichannel routing to meet your specific needs.",
                },
                {
                  step: "Integration with Existing Systems",
                  description: "We integrate Agentforce with your CRM, telephony systems, and other relevant tools for a seamless agent workflow.",
                },
                {
                  step: "Agent Training & Onboarding",
                  description: "We provide comprehensive training to your agents to ensure they can effectively utilize the new tools and features.",
                },
                {
                  step: "Performance Monitoring & Optimization",
                  description: "We help you establish key performance indicators (KPIs) and continuously monitor and optimize your Agentforce implementation for maximum impact.",
                },
                {
                  step: "Ongoing Support & Evolution",
                  description: "We provide ongoing support and guidance to ensure your Agentforce environment continues to evolve with your business needs.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to Empower Your Agents with Salesforce Agentforce?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Salesforce Agentforce experts to discuss your specific service needs and learn how we can help you create a world-class support experience.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Book an Agentforce Consultation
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

export default Agentforces;