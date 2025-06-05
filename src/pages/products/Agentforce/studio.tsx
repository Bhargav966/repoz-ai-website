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
  Brain,
  Lightbulb,
  Cpu,
  Code,
  MessageSquareText,
  Bot,
  Search as SearchIcon,
  ChartPie,
  FileCode2,
  Shield,
  Workflow,
  Layers,    // Added a relevant icon
  Terminal,  // Added another relevant icon
} from "lucide-react";

const AgentStudio = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const studioFeatures = [
    {
      title: "Intuitive Agent Builder",
      description:
        "Visually design and build intelligent agents with a drag-and-drop interface. No coding required.",
      icon: <Layers className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Pre-built Agent Templates",
      description:
        "Get started quickly with ready-to-use agent templates for various applications.",
      icon: <FileCode2 className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Real-time Monitoring",
      description:
        "Track the performance and activity of your agents in real-time with detailed dashboards.",
      icon: <Cpu className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Seamless Integrations",
      description:
        "Connect your agents with other applications and services through our robust integration framework.",
      icon: <Workflow className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Advanced Analytics",
      description:
        "Gain deep insights into agent behavior and user interactions with comprehensive analytics tools.",
      icon: <ChartPie className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Secure and Scalable",
      description:
        "Build and deploy agents on a secure and scalable infrastructure you can trust.",
      icon: <Shield className="h-6 w-6 text-repoz-blue" />,
    },
  ];

  const studioUseCases = [
    {
      title: "Automated Customer Service",
      description:
        "Build chatbots to handle customer inquiries, provide support, and resolve issues efficiently.",
      icon: <Bot className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Intelligent Data Processing",
      description:
        "Create agents to automate data extraction, cleaning, and analysis for better insights.",
      icon: <SearchIcon className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Workflow Automation",
      description:
        "Design agents to automate repetitive tasks and streamline business workflows across departments.",
      icon: <Workflow className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Personalized User Experiences",
      description:
        "Develop agents that understand user preferences and deliver tailored content and recommendations.",
      icon: <Lightbulb className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Proactive Monitoring and Alerts",
      description:
        "Implement agents to monitor systems, detect anomalies, and provide timely alerts.",
      icon: <Shield className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Code Assistance and Generation",
      description:
        "Utilize AI-powered agents to assist with code generation, review, and optimization.",
      icon: <Code className="h-8 w-8 text-repoz-blue" />,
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
            <div className="max-w-6xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Agent Studio
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
              >
                Build and manage <span className="text-blue-500">Intelligent Agents</span> with ease
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Your all-in-one platform for designing, deploying, and monitoring intelligent agents for various applications.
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
                  {/* Ensure Link is rendered on one line with no extra text nodes */}
                  <Link  to="/Contact"><span className="flex items-center justify-center">Learn More <ArrowRight className="ml-2 h-4 w-4" /></span></Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What is Agent Studio? Section */}
        <section className="py-16 bg-gray-50">
          <div className="main-container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">What is Agent Studio?</h2>
              <p className="text-lg text-gray-600 mb-6">
                Agent Studio is a comprehensive platform designed to empower you to build, deploy, and manage intelligent agents efficiently. Whether you're looking to automate customer service, streamline workflows, or gain deeper insights from your data, Agent Studio provides the tools and resources you need.
              </p>
              <p className="text-lg text-gray-600">
                Our intuitive interface and powerful features make it easy for both technical and non-technical users to create sophisticated agents that can automate tasks, make smart decisions, and enhance your business operations.
              </p>
            </div>
          </div>
        </section>

        {/* Features of Agent Studio Section */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features of Agent Studio</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the powerful features that make Agent Studio the ideal platform for building and managing intelligent agents.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {studioFeatures.map((feature, index) => (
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
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits of Agent Studio Section */}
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
                  Unlock the power of Agent Studio
                </h2>
                <div className="space-y-4">
                  {[
                    "Accelerate agent development with an intuitive visual builder.",
                    "Reduce development costs with pre-built templates and integrations.",
                    "Improve efficiency by automating tasks and streamlining workflows.",
                    "Gain real-time insights into agent performance and user interactions.",
                    "Scale your agent deployments easily with our robust infrastructure.",
                    "Ensure data security and compliance with our enterprise-grade platform."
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
                    src="https://images.unsplash.com/photo-1635364736139-c15317a94501?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Agent Studio dashboard"
                    className="rounded-lg w-full object-cover h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    Ready to build your intelligent agents with Agent Studio?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Schedule a demo to see how Agent Studio can transform your automation efforts.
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

        {/* Use Cases for Agent Studio Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Agent Studio use cases</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover the various ways Agent Studio can be used across different industries and applications.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {studioUseCases.map((useCase, index) => (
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
              <h2 className="text-3xl font-bold mb-6">Start building with Agent Studio today!</h2>
              <p className="text-lg text-blue-100 mb-8">
                Unleash the potential of intelligent automation for your business. Get started with Agent Studio now.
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
                  {/* The Link child is written on one line with no extra whitespace */}
                  <Link  to="/contact"><span className="flex items-center justify-center">Contact Us <ChevronRight className="ml-2 h-4 w-4" /></span></Link>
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

export default AgentStudio;
