
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Database, BarChart3, Zap, CheckCircle2, Lightbulb } from "lucide-react";

const AgenticAnalytics = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Tableau Next with Agentforce Implementation Services",
      description: "Combine Tableau's next-generation analytics with Agentforce Implementation Services AI capabilities",
      icon: BarChart3,
      href: "/services/agentic-analytics/tableau-next-agentforce",
      features: ["AI-Powered Insights", "Natural Language Queries", "Automated Analysis", "Smart Recommendations"]
    },
    {
      title: "Microsoft Copilot Data Agent",
      description: "Leverage Microsoft Fabric and Copilot AI for intelligent data processing and analytics",
      icon: Database,
      href: "/services/agentic-analytics/microsoft-copilot-data-agent",
      features: ["Fabric Integration", "Copilot AI Assistant", "Data Pipeline Automation", "Real-time Analytics"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <main className="flex-grow pt-20">

        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-5xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Agentic Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                AI-Powered <span className="text-blue-600">Analytics Solutions</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Transform your data strategy with intelligent agents that understand, analyze, and act on your data autonomously.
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
                  <Link to="/contact">Explore Agentic Solutions</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link to="/services">
                    View All Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What is Agentic Analytics Section */}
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
                  What is Agentic Analytics?
                </span>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  The Future of intelligent data analysis
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Brain className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                    <p className="text-gray-600">AI Agents that can autonomously analyze data and provide insights</p>
                  </div>
                  <div className="flex items-start">
                    <Zap className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                    <p className="text-gray-600">Real-time decision making based on data patterns and trends</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                    <p className="text-gray-600">Automated reporting and alert systems that work 24/7</p>
                  </div>
                  <div className="flex items-start">
                    <Lightbulb className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                    <p className="text-gray-600">Natural language interaction with your data ecosystem</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-8"
              >
                <div className="mb-6 flex justify-center">
                  <img src="https://insightsoftware.com/wp-content/uploads/2025/01/24-12-BLOG-LogiSymphony-AgenticRAG-AI-Yoast-1024.png" alt="Agentic analytics" className="hover:scale-105 transform transition-transform rounded-lg" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to embrace intelligent analytics?</h3>
                  <p className="text-gray-600 mb-4">
                    Discover how agentic analytics can transform your data operations and decision-making processes.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Schedule a Demo</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our agentic analytics solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Choose from our specialized AI-powered analytics platforms designed for modern data-driven organizations.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
                >
                  <div className="flex items-center mb-4">
                    <service.icon className="h-8 w-8 text-repoz-blue mr-3" />
                    <h3 className="text-xl font-semibold text-repoz-soft-black">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-repoz-blue mr-2" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    <Link to={service.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to transform your analytics with AI?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Let's discuss how agentic analytics can revolutionize your data strategy and drive intelligent decision-making.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Start Your AI Analytics Journey</Link>
                <Link to="/contact"><ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
    </div>
  );
};

export default AgenticAnalytics;
