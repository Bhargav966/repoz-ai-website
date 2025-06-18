
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, Brain, MessageCircle, Layers, CheckCircle2, Workflow, Shield, Zap, Cloud, BarChart3, Users } from "lucide-react";

const MicrosoftCopilotDataAgent = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      icon: MessageCircle,
      title: "Conversational Data Interface",
      description: "Interact with your data using natural language through Microsoft Copilot's advanced AI"
    },
    {
      icon: Layers,
      title: "Microsoft Fabric Integration",
      description: "Seamlessly connect to Microsoft Fabric's unified data platform for comprehensive analytics"
    },
    {
      icon: Workflow,
      title: "Automated Data Pipelines",
      description: "AI-powered data ingestion, transformation, and preparation workflows"
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Get instant insights from streaming data with Microsoft's OneLake architecture"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Built-in compliance and security features aligned with Microsoft's enterprise standards"
    },
    {
      icon: Cloud,
      title: "Cloud-Native Architecture",
      description: "Leverage Azure's global infrastructure for scalable data processing and analytics"
    }
  ];

  const fabricCapabilities = [
    "OneLake data lake for unified storage",
    "Power BI integration for advanced visualizations",
    "Azure synapse analytics for data warehousing",
    "Real-time intelligence and streaming analytics",
    "Data factory for ETL/ELT processes",
    "AI and machine learning with Azure ML"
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
                Microsoft Copilot Data Agent
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Intelligent data <span className="text-blue-600">with Microsoft Fabric</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Harness the power of Microsoft Copilot and Fabric to create autonomous data agents that understand, process, and analyze your data with human-like intelligence.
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
                  <Link to='/contact'>Explore Copilot Solutions</Link>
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

        {/* About Microsoft Fabric Section */}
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
                  Microsoft Fabric + Copilot
                </span>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  Unified analytics platform with AI
                </h2>
                <p className="text-gray-600 mb-6">
                  Microsoft Fabric is an end-to-end analytics and data platform that brings together all the data and analytics tools your organization needs. When combined with Copilot's AI capabilities, it creates intelligent data agents that can understand context, automate complex workflows, and provide insights in natural language.
                </p>
                <p className="text-gray-600 mb-6">
                  Our Microsoft Copilot Data Agent solutions leverage this powerful combination to create autonomous systems that can process, analyze, and act on your data without constant human intervention.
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
                    <img src="https://datahubanalytics.com/wp-content/uploads/2024/03/MSFabric_Screenshot.jpg" alt="Microsoft Fabric" className="transition transform hover:scale-105" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">AI-Powered data platform</h3>
                  <p className="text-gray-600 mb-4">
                    Experience the future of data analytics with Microsoft's unified platform enhanced by Copilot's conversational AI.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    <Link to='/contact'>See It In Action</Link>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Copilot data agent capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how Microsoft Copilot transforms your data operations with intelligent automation and natural language processing.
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

        {/* Microsoft Fabric Capabilities Section */}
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
                  Complete Microsoft Fabric integration
                </h2>
                <p className="text-gray-600 mb-6">
                  Our Copilot Data Agent solutions leverage the full spectrum of Microsoft Fabric capabilities to create a comprehensive, AI-driven analytics ecosystem.
                </p>
                <div className="space-y-4">
                  {fabricCapabilities.map((capability, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                      <p className="text-gray-600">{capability}</p>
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
                  <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiSLjhhQvvOjqiZSDXjFVooL24y3s7NvWkerQ2DkzkhFGz597PdsEabVjBB092gdkVEqjJK_1okmy8XAD9b1Qpc5g5iaRhvdz5R2WisWoQVVhEosH0WRav-J8DUJvQrQ6Z-tRsd3fLXDydtso4Ol7o6LeZXlra6ZWSj8OfjFElA4Cct7TxaLi8zYP-_/s2085/image.png" className="rounded-lg transition transform-transition hover:scale-105" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Unified Data Experience</h3>
                  <p className="text-gray-600 mb-4">
                    Microsoft Fabric brings together data engineering, data science, real-time analytics, data warehousing, and business intelligence in one comprehensive platform.
                  </p>
                  <div className="bg-repoz-light-blue bg-opacity-30 rounded-lg p-4">
                    <p className="text-sm text-gray-600 italic">
                      "With Microsoft Fabric and Copilot, we've reduced our data preparation time by 80% while improving data quality and accessibility." - Data Engineering Manager
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Real-World Applications</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See how organizations are leveraging Microsoft Copilot Data Agents to transform their data operations.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card rounded-xl p-6"
              >
                <Users className="h-8 w-8 text-repoz-blue mb-4" />
                <h3 className="text-lg font-semibold mb-2">Customer Intelligence</h3>
                <p className="text-gray-600">Analyze customer behavior patterns and predict churn using AI-powered insights from Fabric's unified data platform.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card rounded-xl p-6"
              >
                <BarChart3 className="h-8 w-8 text-repoz-blue mb-4" />
                <h3 className="text-lg font-semibold mb-2">Financial Analytics</h3>
                <p className="text-gray-600">Automate financial reporting and forecasting with Copilot's natural language processing and Fabric's real-time capabilities.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass-card rounded-xl p-6"
              >
                <Workflow className="h-8 w-8 text-repoz-blue mb-4" />
                <h3 className="text-lg font-semibold mb-2">Operations Optimization</h3>
                <p className="text-gray-600">Optimize supply chain and operations using predictive analytics and automated data processing workflows.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to deploy intelligent data agents?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Discover how Microsoft Copilot and Fabric can transform your data strategy with AI-powered automation and insights.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Start Your Copilot Journey</Link>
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

export default MicrosoftCopilotDataAgent;
