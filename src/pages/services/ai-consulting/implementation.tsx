import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AIImplementationPage = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const aiImplementationData = {
    title: "AI Implementation",
    href: "/services/ai-consulting/implementation",
    icon: Code,
    children: [], // No specific sub-services listed for AI Implementation
    imageSrc: "/images/ai-implementation.svg" // You might need a specific image for AI Implementation
  };

  const benefits = [
    "Build and deploy custom AI models tailored to your unique business needs.",
    "Integrate AI seamlessly into your existing applications and infrastructure.",
    "Automate complex tasks and workflows with intelligent AI solutions.",
    "Enhance decision-making with real-time AI-powered insights.",
    "Improve efficiency and reduce operational costs through AI-driven automation.",
    "Ensure scalability and reliability of your AI systems.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-7xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                AI Implementation Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Bring your <span className="text-blue-600">AI Vision</span> to life with expert Implementation
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our AI implementation services provide the technical expertise to build, deploy, and integrate custom AI solutions that address your specific business challenges.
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
                 <Link to="/contact" > Schedule a Free Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Learn More About Our AI Implementation Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid (Adjusted for AI Implementation Focus) */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our AI Implementation capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a wide range of AI implementation services to transform your AI strategies into tangible solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Since there are no specific children in the data, we can adapt this section */}
              <motion.div
                {...fadeIn}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <Code className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Custom AI Model Development</h3>
                <p className="text-gray-600 mb-6">
                  Develop and train tailored machine learning models using cutting-edge techniques to address your specific business challenges.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <Database className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">AI System Integration</h3>
                <p className="text-gray-600 mb-6">
                  Seamlessly integrate AI models and applications with your existing IT infrastructure, databases, and software systems.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <BrainCircuit className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">AI-Powered Automation</h3>
                <p className="text-gray-600 mb-6">
                  Implement intelligent automation solutions using AI to streamline workflows, improve efficiency, and reduce manual errors.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <BarChart3 className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">AI Analytics and Insights</h3>
                <p className="text-gray-600 mb-6">
                  Develop and deploy AI-driven analytics platforms to extract valuable insights from your data for better decision-making.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.4 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <ArrowUpRight className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Cloud-Based AI Solutions</h3>
                <p className="text-gray-600 mb-6">
                  Leverage the power and scalability of cloud platforms to implement and manage your AI applications efficiently.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.5 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <CheckCircle2 className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">AI Solution Testing and Validation</h3>
                <p className="text-gray-600 mb-6">
                  Ensure the reliability and accuracy of your AI implementations through rigorous testing and validation processes.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key aspects of AI Implementation</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the critical elements involved in successfully implementing AI solutions within your organization.
              </p>
            </div>

            <Tabs defaultValue="customization" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="customization" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Customization</TabsTrigger>
                <TabsTrigger value="integration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Integration</TabsTrigger>
                <TabsTrigger value="automation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Automation</TabsTrigger>
                <TabsTrigger value="scalability" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Scalability</TabsTrigger>
              </TabsList>

              {["customization", "integration", "automation", "scalability"].map((aspect) => (
                <TabsContent key={aspect} value={aspect}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Focused approach to AI {aspect.charAt(0).toUpperCase() + aspect.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {aspect === "customization" && "We build AI solutions that are precisely tailored to your specific business requirements and workflows."}
                          {aspect === "integration" && "Our implementation process ensures seamless integration of AI with your existing systems, minimizing disruption and maximizing efficiency."}
                          {aspect === "automation" && "Leverage AI to automate repetitive and time-consuming tasks, freeing up your human resources for more strategic initiatives."}
                          {aspect === "scalability" && "We design and implement AI solutions that can scale as your business grows and your data volumes increase."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            aspect === "customization" ? "Tailored Model Development" :
                              aspect === "integration" ? "API and SDK Integration" :
                                aspect === "automation" ? "Robotic Process Automation (RPA) with AI" :
                                  "Cloud-Native AI Architectures",

                            aspect === "customization" ? "Industry-Specific Solutions" :
                              aspect === "integration" ? "Data Pipeline Integration" :
                                aspect === "automation" ? "Intelligent Workflow Automation" :
                                  "Horizontal and Vertical Scaling",

                            aspect === "customization" ? "User-Centric Design" :
                              aspect === "integration" ? "Legacy System Connectivity" :
                                aspect === "automation" ? "Cognitive Automation" :
                                  "Distributed AI Systems",

                            "Performance Optimization",
                            "Security and Compliance",
                            "Continuous Monitoring",
                          ].map((feature, index) => (
                            <div key={index} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                        <div className="w-full h-64 bg-white rounded-lg shadow-sm flex items-center justify-center">
                          <Code className="h-20 w-20 text-repoz-blue opacity-70" />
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
                  Unlock the power of AI with our Implementation services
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
                    src="https://elearningindustry.com/wp-content/uploads/2023/02/5-Tips-To-Create-An-Effective-AI-Implementation-Strategy.jpg"
                    alt="AI Implementation process"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to implement AI solutions for your business?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced AI implementation team is ready to help you build and deploy cutting-edge AI applications.
                  </p>
                  <Button
                  
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                >
                 <Link to="/contact" > Schedule a Free Consultation</Link>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our AI Implementation approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured and agile approach to ensure successful AI implementation and integration.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Requirements Gathering",
                  description: "We work closely with you to understand your specific business needs and define the scope of the AI implementation project.",
                },
                {
                  step: "Solution Design",
                  description: "Our team designs a robust and scalable AI solution architecture that aligns with your technical infrastructure and business objectives.",
                },
                {
                  step: "Model Development & Training",
                  description: "We develop and train custom AI models using appropriate datasets and machine learning techniques.",
                },
                {
                  step: "System Integration",
                  description: "We seamlessly integrate the AI models and applications with your existing systems and data sources.",
                },
                {
                  step: "Testing & Validation",
                  description: "We conduct rigorous testing and validation to ensure the accuracy, reliability, and performance of the implemented AI solutions.",
                },
                {
                  step: "Deployment & Monitoring",
                  description: "We deploy the AI solutions to your environment and establish continuous monitoring to ensure optimal performance and identify areas for improvement.",
                },
                {
                  step: "Ongoing Support & Maintenance",
                  description: "We provide ongoing support and maintenance to ensure the long-term success of your AI implementations.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to Implement AI solutions for your business?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our AI implementation experts to discuss your project requirements and learn how we can help you achieve your AI goals.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Book a Consultation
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

export default AIImplementationPage;