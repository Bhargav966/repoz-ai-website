import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, Brain, BarChart3, TrendingUp, Users, Zap, CheckCircle2, Play, Award, Target, Globe, Shield } from "lucide-react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/header";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";

const Showcase = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const impactMetrics = [
    {
      number: "20+",
      label: "Successful Migrations",
      description: "Enterprise-scale BI platform migrations completed"
    },
    {
      number: "70%",
      label: "Faster Implementation",
      description: "Average reduction in migration timeline"
    },
    {
      number: "72%",
      label: "Data Accuracy",
      description: "Guaranteed data integrity during migration"
    }
    
  ];

  const solutions = [
    {
      icon: Database,
      title: "Smart AI Migrator",
      description: "Automated migration from legacy BI platforms to modern analytics solutions with AI-powered code translation.",
      features: ["Zero-downtime migration", "Automated testing", "Legacy system compatibility"],
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Brain,
      title: "Intelligent AI Agents",
      description: "Deploy autonomous agents that handle complex data workflows and provide real-time insights.",
      features: ["24/7 automation", "Intelligent decision-making", "Scalable processing"],
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: BarChart3,
      title: "Agentic Analytics",
      description: "Next-generation analytics powered by context-aware agents that deliver actionable business insights.",
      features: ["Predictive analytics", "Contextual insights", "Autonomous reporting"],
      gradient: "from-green-500 to-green-600"
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Leading AI migration technology"
    },
    {
      icon: Target,
      title: "Proven Results",
      description: "98% client satisfaction rate"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving enterprises worldwide"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security standards"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header/>
      <main className="flex-grow pt-20">

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-[5%] pb-[5%] overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Content */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-8"
                >
                  <div>
                    <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                      AI-Powered Migration Solutions
                    </span>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                      Transform your
                      <span className="block text-blue-600">Analytics Journey</span>
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed mb-8">
                      Accelerate your business intelligence migration with our AI-driven platform. 
                      From legacy systems to modern analytics—automated, secure, and efficient.
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={() => setIsMeetingFormOpen(true)}
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-300"
                    >
                      Get Free Assessment
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
                      onClick={() => window.location.href = "/try-for-free"}
                    >
                      Try Demo
                      <Play className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </motion.div>

                {/* Right Content - Video/Demo */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-2">
                    <div className="aspect-video rounded-xl overflow-hidden">
                      <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        title="AI Migration Demo"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-xl shadow-lg">
                    <img src="./logo.png" alt="" className="h-6 w-6"/>
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-green-500 text-white p-3 rounded-xl shadow-lg">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Metrics Section */}
        <section className="pt-[2%] pb-[2%] bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Proven impact across industries</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Our AI-powered migration solutions deliver measurable results for enterprises worldwide
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {impactMetrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="text-4xl font-bold text-blue-600 mb-2">{metric.number}</div>
                    <div className="text-lg font-semibold text-gray-900 mb-2">{metric.label}</div>
                    <p className="text-gray-600 text-sm">{metric.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ROI Analysis Section */}
        <section className="py-[3%] bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left - ROI Content */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
                    ROI Analysis
                  </span>
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">
                    Maximize your investment returns
                  </h2>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    Our comprehensive ROI analysis demonstrates how AI-driven migration delivers measurable 
                    business value across all enterprise functions, from cost reduction to productivity gains.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg">
                          <achievement.icon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{achievement.title}</h4>
                          <p className="text-gray-600 text-sm">{achievement.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => setIsMeetingFormOpen(true)}
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg"
                  >
                    Get custom ROI report
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>

                {/* Right - Interactive ROI Dashboard */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl shadow-xl p-4">
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: 0,
                          paddingTop: "56.25%",
                          paddingBottom: 0,
                          boxShadow: "0 2px 8px 0 rgba(63,69,81,0.16)",
                          marginTop: "1.6em",
                          marginBottom: "0.9em",
                          overflow: "hidden",
                          borderRadius: 8,
                          willChange: "transform"
                        }}
                      >
                        <iframe
                          loading="lazy"
                          style={{
                            position: "absolute",
                            width: "100%",
                            height: "100%",
                            top: 0,
                            left: 0,
                            border: "none",
                            padding: 0,
                            margin: 0
                          }}
                          src="https://www.canva.com/design/DAGptic2eYA/_wXyeg2HBALoic_8wn6u4w/view?embed"
                          allowFullScreen
                          allow="fullscreen"
                        />
                      </div>
                      <a href="https://www.canva.com/design/DAGptic2eYA/_wXyeg2HBALoic_8wn6u4w/view?utm_content=DAGptic2eYA&utm_campaign=designshare&utm_medium=embeds&utm_source=link" target="_blank" rel="noopener">REPOZ.AI SHOWCASE PPT</a> by REPOZ AI
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-6 -left-6 w-12 h-12 bg-blue-600 rounded-full opacity-20"></div>
                  <div className="absolute -bottom-4 -right-3 w-8 h-8 bg-green-500 rounded-full opacity-30"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="py-[3%] bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
                  Our Solutions
                </span>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">AI-Powered migration & analytics</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Comprehensive solutions that transform your data infrastructure with intelligent automation
                </p>
              </div>
              <div className="grid lg:grid-cols-3 gap-8">
                {solutions.map((solution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group p-8 bg-white border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${solution.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <solution.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{solution.description}</p>
                    <ul className="space-y-3">
                      {solution.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-[5%] bg-gradient-to-r from-blue-600 to-blue-700 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-pattern opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Ready to transform your analytics infrastructure?</h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Join hundreds of enterprises that have successfully modernized their BI platforms 
                with our AI-powered migration solutions. Start your transformation today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-300"
                >
                  Schedule Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-blue-600 hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
                  onClick={() => window.location.href = "/try-for-free"}
                >
                  Try Migration Tool
                  <Database className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer/>
        <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
      </main>
    </div>
  );
};

export default Showcase;
