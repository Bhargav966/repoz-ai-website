import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, BarChart3, ArrowUpRight, LayoutDashboard, Cloud, Database, Users, Rocket, Cpu, Sparkles, ShieldCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LayoutHeader from "@/components/layout/header";

const TableauNext = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      title: "Modern Dashboard Design",
      description: "Next-gen visualization techniques with interactive storytelling capabilities",
      icon: <LayoutDashboard className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "AI-Powered Analytics",
      description: "Embedded machine learning models for predictive insights",
      icon: <Sparkles className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Real-time Data Streams",
      description: "Low-latency data processing and live dashboard updates",
      icon: <Cpu className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Enhanced Security",
      description: "Advanced governance and data protection measures",
      icon: <ShieldCheck className="h-6 w-6 text-repoz-blue" />,
    },
  ];

  const benefits = [
    "30-50% faster dashboard performance",
    "AI-driven insights automation",
    "Seamless cloud-native architecture",
    "Enterprise-grade scalability",
    "Unified data governance",
    "Mobile-first responsive design"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LayoutHeader />
      <main className="flex-grow pt-20">

        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-5xl mx-auto text-center">
              <motion.span 
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Next Generation Tableau
              </motion.span>
              <motion.h1 
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Transform your analytics with <span className="text-blue-600">Tableau Next</span>
              </motion.h1>
              <motion.p 
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Leverage cutting-edge features and modern architecture to unlock the full potential of your Tableau ecosystem.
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
                  Start Modernization Journey
                </Button>
                <Button 
                  asChild
                  size="lg" 
                  variant="outline" 
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/services/tableau/gallery">
                    See Tableau Gallery
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Tableau Next capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Advanced features designed for modern analytics requirements
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{feature.title}</h3>
                  <p className="text-gray-600 mb-6">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-8"
              >
                <div className="mb-6">
                  <img 
                    src="https://sdmntprcentralus.oaiusercontent.com/files/00000000-3e40-61f5-8a9c-595e4749c05d/raw?se=2025-06-06T13%3A55%3A09Z&sp=r&sv=2024-08-04&sr=b&scid=a2ad2cc8-08bc-59d1-bb20-976db2f5edb5&skoid=24a7dec3-38fc-4904-b888-8abe0855c442&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-06-06T12%3A39%3A43Z&ske=2025-06-07T12%3A39%3A43Z&sks=b&skv=2024-08-04&sig=96HD3cbW9JUmBsW0Dtr0JO1UFDOCVQ4zgzpQH7XbBdY%3D" 
                    alt="Tableau Next Architecture"
                    className="rounded-lg w-[100%] h-64 object-fit shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-bold text-repoz-soft-black mb-4">Modern Architecture</h3>
                <p className="text-gray-600 mb-6">
                  Cloud-native design with microservices architecture and automated scaling capabilities.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['AWS/Azure/GCP Integration', 'Kubernetes Orchestration', 'Real-time APIs', 'MLOps Integration'].map((item, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 text-repoz-blue mr-2" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">Why choose Tableau Next?</h2>
                <div className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start p-4 bg-white rounded-xl shadow-sm hover:shadow-medium transition-shadow"
                    >
                      <Rocket className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-1 mr-4" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{benefit}</h3>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready for Next-Gen analytics?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Transform your Tableau environment with our cutting-edge modernization solutions.
              </p>
              <Button 
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg" 
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Schedule Architecture Review
                <ArrowRight className="ml-2 h-5 w-5" />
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

export default TableauNext;