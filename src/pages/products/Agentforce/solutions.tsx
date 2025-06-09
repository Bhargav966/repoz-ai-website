import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Zap,
  Layers,
  Cpu,
  ChartPie,
  Shield,
  Workflow,
  FileCode2,
  Lightbulb,
  Bot,
  Search as SearchIcon,
  Code,
} from "lucide-react";

const IndustrySolutions = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Customize features to reflect industry-specific solutions
  const industryFeatures = [
    {
      title: "Customizable Platforms",
      description:
        "Tailor-made platforms to meet the specific demands of your industry and business processes.",
      icon: <Layers className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Seamless Integrations",
      description:
        "Integrate with your existing systems effortlessly to streamline operations and boost efficiency.",
      icon: <Workflow className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Advanced Analytics",
      description:
        "Leverage powerful analytics tools to gain actionable insights and drive informed decisions.",
      icon: <ChartPie className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Robust Security",
      description:
        "Meet industry-specific compliance standards with secure infrastructure and data protection.",
      icon: <Shield className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Rapid Deployment",
      description:
        "Accelerate your digital transformation with solutions that are quick to deploy and scale.",
      icon: <Cpu className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Innovative Technology",
      description:
        "Stay ahead with cutting-edge technology that empowers you to transform your industry.",
      icon: <Lightbulb className="h-6 w-6 text-repoz-blue" />,
    },
  ];

  // Use cases reflect common industry challenges
  const industryUseCases = [
    {
      title: "Manufacturing Optimization",
      description:
        "Improve production efficiency, supply chain management, and quality control through technology-driven insights.",
      icon: <FileCode2 className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Healthcare Transformation",
      description:
        "Enhance patient care, optimize resource management, and ensure regulatory compliance in healthcare settings.",
      icon: <Bot className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Financial Services",
      description:
        "Streamline operations, improve fraud detection, and boost customer engagement in the financial sector.",
      icon: <SearchIcon className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Retail Innovation",
      description:
        "Deliver personalized customer experiences, optimize inventory management, and enhance omnichannel engagement.",
      icon: <Code className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Logistics & Supply Chain",
      description:
        "Optimize route planning, track shipments in real time, and improve fleet management efficiency.",
      icon: <Workflow className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Energy & Utilities",
      description:
        "Leverage predictive maintenance, improve resource management, and optimize energy usage for better sustainability.",
      icon: <ChartPie className="h-8 w-8 text-repoz-blue" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white relative overflow-hidden">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-repoz-blue opacity-5 rounded-full blur-3xl -z-10 animate-float"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-repoz-blue opacity-5 rounded-full blur-3xl -z-10 animate-float animation-delay-2000"></div>
          <div className="main-container">
            <div className="max-w-4xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Industry Solutions
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
              >
                Transform your industry with <span className="text-blue-500">Tailored Solutions</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Empower your business with innovative solutions designed for your industry. From manufacturing to healthcare, we deliver technology that drives success.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                >
                  Request a Demo
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    <span className="flex items-center justify-center">Learn More <ArrowRight className="ml-2 h-4 w-4" /></span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What is Industry Solutions? Section */}
        <section className="py-16 bg-gray-50">
          <div className="main-container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">What are Industry Solutions?</h2>
              <p className="text-lg text-gray-600 mb-6">
                Industry Solutions is our integrated approach to delivering customized technology and services tailored to the unique challenges of your field. Whether you operate in manufacturing, healthcare, finance, or retail, our solutions help you achieve efficiency, scalability, and innovation.
              </p>
              <p className="text-lg text-gray-600">
                Designed with industry-specific requirements in mind, our platform empowers businesses to streamline operations, enhance productivity, and drive growth.
              </p>
            </div>
          </div>
        </section>

        {/* Features of Industry Solutions Section */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features of Industry Solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore a suite of powerful features designed to help you overcome industry challenges and achieve operational excellence.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industryFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits of Industry Solutions Section */}
        <section className="py-16 bg-repoz-off-white">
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
                  The advantages of tailored Industry Solutions
                </h2>
                <div className="space-y-4">
                  {[
                    "Increase operational efficiency with customized automation.",
                    "Reduce costs through integrated, scalable solutions.",
                    "Enhance customer satisfaction with personalized services.",
                    "Improve decision-making with data-driven insights.",
                    "Accelerate innovation with cutting-edge technology.",
                    "Ensure compliance with industry-specific standards."
                  ].map((benefit, index) => (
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
                    src="https://prompttechsolutions.com/wp-content/uploads/2025/02/industrial-solutions.jpg"
                    alt="Industry Solutions dashboard"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    Ready to transform your Industry?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Schedule a demo to discover how our tailored industry solutions can drive innovation and success.
                  </p>
                  <Button
                    onClick={() => setIsMeetingFormOpen(true)}
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                  >
                    <Zap className="mr-2 h-4 w-4" />
                    Book a Demo
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Use Cases for Industry Solutions Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Industry use cases</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See how our solutions are making a difference across diverse sectors by addressing unique challenges and driving growth.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industryUseCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 h-full"
                >
                  <div className="mb-4 p-3 bg-repoz-light-blue inline-block rounded-lg">
                    {useCase.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-6 text-repoz-soft-black">{useCase.title}</h3>
                  <p className="text-gray-700">{useCase.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Start transforming your industry today!</h2>
              <p className="text-lg text-blue-100 mb-8">
                Unlock the potential of tailored solutions for your business. Get started with Industry Solutions now.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
                >
                  Get Started
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-blue-500 hover:bg-white/10 transition-colors rounded-full w-[150px] px-6 py-3"
                >
                  <Link  to="/contact">
                    <span className="flex items-center justify-center">
                      Contact Us <ChevronRight className="ml-2 h-4 w-4" />
                    </span>
                  </Link>
                </Button>
              </div>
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

export default IndustrySolutions;
