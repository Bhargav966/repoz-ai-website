
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, Brain, BarChart3, TrendingUp, Users, Zap, CheckCircle2, Play } from "lucide-react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/header";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";

const Showcase = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const roiMetrics = [
    {
      icon: TrendingUp,
      metric: "80%",
      description: "Faster Migration Time"
    },
    {
      icon: Users,
      metric: "60%",
      description: "Reduced Manual Effort"
    },
    {
      icon: BarChart3,
      metric: "90%",
      description: "Data Accuracy Improvement"
    },
    {
      icon: Zap,
      metric: "70%",
      description: "Cost Reduction"
    }
  ];

  const features = [
    {
      title: "Smart AI Migrator",
      description: "Automated migration from legacy BI platforms to modern analytics solutions with AI-powered code translation and optimization.",
      benefits: ["Reduced migration time", "Automated testing", "Zero data loss"]
    },
    {
      title: "AI Agents",
      description: "Intelligent agents that handle complex data workflows, automate report generation, and provide real-time insights.",
      benefits: ["24/7 automation", "Intelligent workflows", "Real-time processing"]
    },
    {
      title: "Agentic Analytics",
      description: "Next-generation analytics powered by autonomous agents that understand context and deliver actionable insights.",
      benefits: ["Contextual insights", "Autonomous operation", "Predictive analytics"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <main className="flex-grow pt-20">
       
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              <span className="inline-block bg-blue-600 bg-opacity-10 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                AI-Driven Migration Showcase
              </span>
              <h1 className="text-4xl md:text-7xl font-bold text-gray-900 mb-6">
                Transform Your <span className="text-blue-600">Analytics Journey</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Split Section - Left: Content & ROI, Right: Video */}
        <section className=" bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-stretch min-h-[600px]">
              
              {/* Left Side - Content & ROI */}
              <div className="flex flex-col justify-between space-y-8 h-full">
                {/* Description */}
                <div>
                  <p className="text-xl text-gray-600 mb-8">
                    Discover how our AI-powered migration tools deliver exceptional ROI by automating complex data migrations, 
                    deploying intelligent agents, and enabling autonomous analytics workflows.
                  </p>
                </div>

                {/* ROI Metrics */}
                <div className="flex-grow">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Proven ROI Results</h2>
                    <p className="text-lg text-gray-600">
                      Our customers see immediate value from AI-driven migration and analytics automation.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {roiMetrics.map((metric, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 rounded-xl p-4 text-center border border-gray-200"
                      >
                        <metric.icon className="h-6 w-6 text-blue-600 mx-auto mb-3" />
                        <div className="text-2xl font-bold text-gray-900 mb-1">{metric.metric}</div>
                        <p className="text-gray-600 text-sm">{metric.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 ml-[20%] mt-auto">
                  <Button
                    onClick={() => setIsMeetingFormOpen(true)}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 transition-all text-white font-medium shadow-lg rounded-full px-6 py-3"
                  >
                    Schedule a Demo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300 rounded-full px-6 py-3"
                    onClick={() => window.location.href = "/try-for-free"}
                  >
                    Try Our Migrator
                  </Button>
                </div>
              </div>

              {/* Right Side - Video */}
              <div className="flex flex-col justify-between h-full">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">See It In Action</h2>
                  <p className="text-lg text-gray-600">
                    Watch how our AI-driven migration tools transform complex data workflows into automated, intelligent processes.
                  </p>
                </div>
                <div className="flex-grow flex items-center">
                  <div
                    className="relative rounded-xl overflow-hidden shadow-2xl w-full"
                    style={{ paddingBottom: '56.25%', height: 0 }}
                  >
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="AI Migration Demo"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Migration Journey Section - Matching Structure */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-stretch min-h-[600px]">
              
              {/* Left Side - Content */}
              <div className="flex flex-col justify-between space-y-8 h-full">
                {/* Header */}
                <div>
                  <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4 w-fit">
                    Migration Excellence
                  </span>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    From Legacy to AI-Powered Analytics
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    Our Smart AI Migrator doesn't just move your data—it transforms your entire analytics infrastructure. 
                    By combining automated migration with intelligent agents and agentic analytics, we deliver a complete 
                    modernization that pays for itself through improved efficiency and insights.
                  </p>
                </div>

                {/* Features List */}
                <div className="flex-grow">
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <Database className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1 mr-4" />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Automated Migration</h4>
                        <p className="text-gray-600">AI-powered code translation and optimization with zero data loss guarantee</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Brain className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1 mr-4" />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Intelligent Agents</h4>
                        <p className="text-gray-600">Autonomous workflows and real-time processing that work 24/7</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <BarChart3 className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1 mr-4" />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Agentic Analytics</h4>
                        <p className="text-gray-600">Context-aware insights and predictive capabilities powered by AI</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  <Button
                    onClick={() => setIsMeetingFormOpen(true)}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 transition-all text-white font-medium shadow-lg rounded-full px-6 py-3"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Right Side - ROI Analysis */}
              <div className="flex flex-col justify-between h-full">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Detailed ROI Analysis</h2>
                  <p className="text-lg text-gray-600">
                    Explore our comprehensive analysis of how AI-driven migration delivers measurable business value across all enterprise functions.
                  </p>
                </div>
                <div className="flex-grow flex items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="w-full"
                  >
                    <div 
                      id="1748292804113" 
                      style={{
                        width: '100%',
                        maxWidth: '100%',
                        height: '400px',
                        display: 'block',
                        position: 'relative',
                        border: '2px solid #dee1e5',
                        borderRadius: '12px'
                      }}
                    >
                      <iframe 
                        allow="clipboard-write" 
                        allowFullScreen={true}
                        style={{
                          width: '100%',
                          height: '100%',
                          border: 'none',
                          borderRadius: '12px'
                        }}
                        src="https://app.presentations.ai/view/YMaqvC" 
                        scrolling="no"
                      />
                    </div>
                  </motion.div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-5 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered Solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our comprehensive suite of AI tools transforms how organizations handle data migration and analytics.
              </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
                >
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-blue-600 flex-shrink-0 mr-2" />
                        <span className="text-sm text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Analytics?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Join hundreds of organizations that have successfully modernized their analytics infrastructure with our AI-powered migration tools.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
                >
                  Get Your ROI Assessment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 transition-colors rounded-full px-6 py-3"
                  onClick={() => window.location.href = "/try-for-free"}
                >
                  Try Free Migration Tool
                </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Footer Section */}
        <Footer/>
        <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
      </main>
    </div>
  );
};

export default Showcase;
