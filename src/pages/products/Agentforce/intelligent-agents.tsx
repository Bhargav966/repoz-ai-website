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
} from "lucide-react";

const IntelligentAgents = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const agentTypes = [
    {
      title: "Rule-Based Agents",
      description:
        "Follow predefined rules to make decisions and take actions. Ideal for structured and predictable environments.",
      icon: <Code className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Reflex Agents",
      description:
        "React to the current environment based on a direct mapping of conditions to actions.",
      icon: <Cpu className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Model-Based Agents",
      description:
        "Maintain an internal model of the environment, allowing them to make more informed decisions.",
      icon: <Brain className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Learning Agents",
      description:
        "Can learn from past experiences and adapt their behavior over time to improve performance.",
      icon: <Lightbulb className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Utility-Based Agents",
      description:
        "Make decisions based on maximizing a utility function, which measures their performance.",
      icon: <ChartPie className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Natural Language Agents",
      description:
        "Interact with users using natural language, understanding and responding to queries and commands.",
      icon: <MessageSquareText className="h-6 w-6 text-repoz-blue" />,
    },
  ];

  const useCases = [
    {
      title: "Customer Support Automation",
      description:
        "Deploy intelligent chatbots to handle common customer inquiries, freeing up human agents for complex issues.",
      icon: <Bot className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Data Analysis and Reporting",
      description:
        "Utilize agents to automatically collect, process, and analyze data to generate insightful reports.",
      icon: <SearchIcon className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Workflow Automation",
      description:
        "Automate repetitive tasks and streamline business processes with intelligent agents that can trigger actions based on specific conditions.",
      icon: <Workflow className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Personalized Recommendations",
      description:
        "Implement agents that learn user preferences and provide tailored recommendations for products, services, or content.",
      icon: <Lightbulb className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Security Monitoring",
      description:
        "Employ intelligent agents to monitor systems for threats and anomalies, providing real-time alerts and automated responses.",
      icon: <Shield className="h-8 w-8 text-repoz-blue" />,
    },
    {
      title: "Code Generation",
      description:
        "Leverage AI agents to assist in software development by generating code snippets, automating testing, and improving code quality.",
      icon: <FileCode2 className="h-8 w-8 text-repoz-blue" />,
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
                Intelligent Agents
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
              >
                Unleash the Power of{" "}
                <span className="text-blue-500">Intelligent Automation</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Build and deploy intelligent agents that automate tasks, make
                smart decisions, and enhance your business operations.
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
                  Request a Consultation
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    <span className="flex items-center justify-center">
                      Explore Use Cases
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What are Intelligent Agents? Section */}
        <section className="py-16 bg-gray-50">
          <div className="main-container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                What are Intelligent Agents?
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Intelligent agents are autonomous entities that perceive their
                environment through sensors and act upon that environment through
                actuators to achieve a specific goal. They can be software
                programs, robots, or even humans. The key characteristic of an
                intelligent agent is its ability to make decisions and take actions
                in a rational manner.
              </p>
              <p className="text-lg text-gray-600">
                These agents can range from simple rule-based systems to complex
                learning machines that adapt to new information and improve their
                performance over time. Their applications are vast, spanning across
                various industries and domains, helping to automate tasks, improve
                efficiency, and provide valuable insights.
              </p>
            </div>
          </div>
        </section>

        {/* Types of Intelligent Agents Section */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Types of Intelligent Agents
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the different types of intelligent agents, each designed
                with specific capabilities and applications in mind.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {agentTypes.map((agentType, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {agentType.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">
                    {agentType.title}
                  </h3>
                  <p className="text-gray-600">{agentType.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits of Intelligent Agents Section */}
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
                  Unlock the Advantages of Intelligent Agents
                </h2>
                <div className="space-y-4">
                  {[
                    "Increased efficiency through automation of repetitive tasks",
                    "Improved accuracy and reduced human errors",
                    "Enhanced decision-making with data-driven insights",
                    "24/7 availability and scalability to meet fluctuating demands",
                    "Personalized experiences for users and customers",
                    "Cost reduction by optimizing resource allocation",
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
                    src="https://images.unsplash.com/photo-1517694712202-14f95a5f8498?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Intelligent agent dashboard"
                    className="rounded-lg w-full object-cover h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    Ready to integrate intelligent agents into your business?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Schedule a demo to explore how our intelligent agent solutions
                    can drive innovation.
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

        {/* Use Cases Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Intelligent Agent Use Cases
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how intelligent agents are transforming various industries
                and solving real-world problems.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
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
                  <h3 className="text-xl font-semibold mb-6 text-repoz-soft-black">
                    {useCase.title}
                  </h3>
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
              <h2 className="text-3xl font-bold mb-6">
                Ready to Implement Intelligent Agents?
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our experts to discuss your specific needs and explore
                how intelligent agents can drive your business forward.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
                >
                  Get Started Now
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
      <MeetingForm
        isOpen={isMeetingFormOpen}
        onClose={() => setIsMeetingFormOpen(false)}
      />
    </div>
  );
};

export default IntelligentAgents;
