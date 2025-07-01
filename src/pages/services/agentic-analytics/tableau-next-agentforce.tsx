
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Brain, MessageSquare, Zap, CheckCircle2, TrendingUp, Users, Clock, Shield } from "lucide-react";

const TableauNextAgentforce = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      icon: MessageSquare,
      title: "Natural Language Analytics",
      description: "Ask questions about your data in plain English and get instant visualizations"
    },
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description: "Leverage Agentforce Implementation Services AI to automatically discover patterns and anomalies in your data"
    },
    {
      icon: Zap,
      title: "Automated Dashboard Creation",
      description: "Generate comprehensive dashboards automatically based on your data and business goals"
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Forecast trends and outcomes using advanced machine learning algorithms"
    },
    {
      icon: Users,
      title: "Collaborative Intelligence",
      description: "Share AI-generated insights across teams with contextual recommendations"
    },
    {
      icon: Shield,
      title: "Governed AI",
      description: "Enterprise-grade security and governance for all AI-driven analytics"
    }
  ];

  const benefits = [
    "Reduce time-to-insight from days to minutes",
    "Democratize data analytics across your organization",
    "Automate repetitive analysis tasks",
    "Get proactive alerts on data changes",
    "Scale analytics capabilities without increasing headcount",
    "Ensure data governance and compliance"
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
                Tableau Next + Agentforce Implementation Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Next-Generation <span className="text-blue-600">Analytics with AI</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Combine Tableau's powerful visualization capabilities with Agentforce Implementation Services AI to create intelligent, autonomous analytics experiences.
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
                  <Link to="/contact">Schedule a Demo</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link to="/services/agentic-analytics">
                    Back to Agentic Analytics
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What is Tableau Next Section */}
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
                  About Tableau Next
                </span>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  The evolution of business intelligence
                </h2>
                <p className="text-gray-600 mb-6">
                  Tableau Next represents the future of analytics, where artificial intelligence meets data visualization. By integrating with Agentforce Implementation Services, it creates an autonomous analytics platform that doesn't just show you what happened, but predicts what will happen and recommends what you should do about it.
                </p>
                <p className="text-gray-600 mb-6">
                  This revolutionary platform transforms how organizations interact with data, making analytics accessible to everyone while maintaining enterprise-grade governance and security.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-8"
              >
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    {/* Tableau Logo */}
                    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
                        <rect width="1.5" height="9" x="22.75" y="1" fill="#78909c"></rect>
                        <rect width="9" height="1.5" x="19" y="4.75" fill="#78909c"></rect>
                        <rect width="1.5" height="9" x="40.75" y="19" fill="#5c6bc0"></rect>
                        <rect width="9" height="1.5" x="37" y="22.75" fill="#5c6bc0"></rect>
                        <rect width="1.5" height="9" x="4.75" y="19" fill="#78909c"></rect>
                        <rect width="9" height="1.5" x="1" y="22.75" fill="#78909c"></rect>
                        <rect width="1.5" height="9" x="22.75" y="37" fill="#5c6bc0"></rect>
                        <rect width="9" height="1.5" x="19" y="40.75" fill="#5c6bc0"></rect>
                        <rect width="17" height="3" x="15" y="22" fill="#e8762d"></rect>
                        <rect width="3" height="17" x="22" y="15" fill="#e8762d"></rect>
                        <rect width="2" height="14" x="11" y="6" fill="#ffa000"></rect>
                        <rect width="14" height="2" x="5" y="12" fill="#ffa000"></rect>
                        <rect width="2" height="14" x="34" y="6" fill="#607d8b"></rect>
                        <rect width="14" height="2" x="28" y="12" fill="#607d8b"></rect>
                        <rect width="2" height="14" x="11" y="27" fill="#c62828"></rect>
                        <rect width="14" height="2" x="5" y="33" fill="#c62828"></rect>
                        <rect width="2" height="14" x="34" y="27" fill="#0d47a1"></rect>
                        <rect width="14" height="2" x="28" y="33" fill="#0d47a1"></rect>
                    </svg>
                    
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Intelligent analytics platform</h3>
                  <p className="text-gray-600 mb-4">
                    Experience the power of AI-driven analytics that understands your business context and provides actionable insights automatically.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Explore Capabilities</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Features & Capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how Tableau Next with Agentforce Implementation Services transforms your analytics workflow with intelligent automation.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-6 transition-all duration-300 hover:shadow-medium"
                >
                  <feature.icon className="h-8 w-8 text-repoz-blue mb-4" />
                  <h3 className="text-lg font-semibold mb-2 text-repoz-soft-black">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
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
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  Transform your analytics ROI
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
                <div className="mb-6 flex justify-center">
                  <Clock className="h-16 w-16 text-repoz-blue opacity-70" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">90% Faster Insights</h3>
                  <p className="text-gray-600 mb-4">
                    Organizations using Tableau Next with Agentforce Implementation Services report dramatic reductions in time-to-insight, from days to minutes.
                  </p>
                  <div className="bg-repoz-light-blue bg-opacity-30 rounded-lg p-4">
                    <p className="text-sm text-gray-600 italic">
                      "The AI capabilities have transformed how our teams interact with data. What used to take our analysts hours now happens automatically." - Chief Data Officer, Fortune 500 Company
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to experience intelligent analytics?</h2>
              <p className="text-lg text-blue-100 mb-8">
                See how Tableau Next with Agentforce Implementation Services can transform your organization's approach to data and analytics.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to='/contact'>Schedule Your Demo Today</Link>
                <Link to='/contact'><ArrowRight className="ml-2 h-5 w-5" /></Link>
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

export default TableauNextAgentforce;
