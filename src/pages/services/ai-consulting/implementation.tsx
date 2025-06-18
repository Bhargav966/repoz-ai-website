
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
        <section className="pt-20 pb-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-blue-600 bg-opacity-10 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                AI Implementation Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-gray-900 mb-6"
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
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 transition-all text-white font-medium shadow-lg rounded-full px-6 py-3"
                >
                  <Link to="/contact">Schedule a Free Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link to="/contact">
                    Learn More About Our AI Implementation Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our AI Implementation capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a wide range of AI implementation services to transform your AI strategies into tangible solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                {...fadeIn}
                className="bg-white rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl group border border-gray-100"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <Code className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Custom AI Model Development</h3>
                <p className="text-gray-600 mb-6">
                  Develop and train tailored machine learning models using cutting-edge techniques to address your specific business challenges.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl group border border-gray-100"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <Database className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">AI System Integration</h3>
                <p className="text-gray-600 mb-6">
                  Seamlessly integrate AI models and applications with your existing IT infrastructure, databases, and software systems.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl group border border-gray-100"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <BrainCircuit className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">AI-Powered Automation</h3>
                <p className="text-gray-600 mb-6">
                  Implement intelligent automation solutions using AI to streamline workflows, improve efficiency, and reduce manual errors.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl group border border-gray-100"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">AI Analytics and Insights</h3>
                <p className="text-gray-600 mb-6">
                  Develop and deploy AI-driven analytics platforms to extract valuable insights from your data for better decision-making.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl group border border-gray-100"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <ArrowUpRight className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Cloud-Based AI Solutions</h3>
                <p className="text-gray-600 mb-6">
                  Leverage the power and scalability of cloud platforms to implement and manage your AI applications efficiently.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl group border border-gray-100"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">AI Solution Testing and Validation</h3>
                <p className="text-gray-600 mb-6">
                  Ensure the reliability and accuracy of your AI implementations through rigorous testing and validation processes.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Key aspects of AI Implementation</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the critical elements involved in successfully implementing AI solutions within your organization.
              </p>
            </div>

            <Tabs defaultValue="customization" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="customization" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Customization</TabsTrigger>
                <TabsTrigger value="integration" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Integration</TabsTrigger>
                <TabsTrigger value="automation" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Automation</TabsTrigger>
                <TabsTrigger value="scalability" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Scalability</TabsTrigger>
              </TabsList>

              <TabsContent value="customization">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Tailored AI Development</h3>
                      <p className="text-gray-600 mb-6">
                        We craft bespoke AI solutions that perfectly align with your business objectives, industry requirements, and organizational culture for maximum impact.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Business-Specific Algorithm Design",
                          "Industry Expertise Integration",
                          "Custom Data Processing Pipelines",
                          "Adaptive Learning Systems",
                          "Compliance-First Architecture",
                          "ROI-Focused Implementation",
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50 h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&h=300&fit=crop"
                          alt="AI customization and development on laptop"
                          className="w-full h-full object-fill"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="integration">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Enterprise System Integration</h3>
                      <p className="text-gray-600 mb-6">
                        Connect AI capabilities seamlessly with your existing technology ecosystem, ensuring smooth data flow and unified operations across all platforms.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Enterprise Resource Planning (ERP) Integration",
                          "Customer Relationship Management (CRM) Connectivity",
                          "Database and Data Warehouse Linkage",
                          "Third-Party Application Bridges",
                          "Real-Time Data Synchronization",
                          "Cross-Platform Compatibility",
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50 h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop"
                          alt="System integration programming interface"
                          className="w-full h-full object-fill"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="automation">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Smart Workflow Automation</h3>
                      <p className="text-gray-600 mb-6">
                        Transform manual processes into intelligent, self-managing workflows that adapt to changing conditions and continuously optimize performance.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Intelligent Decision Making Systems",
                          "Automated Quality Control Processes",
                          "Dynamic Resource Allocation",
                          "Predictive Maintenance Scheduling",
                          "Smart Customer Service Workflows",
                          "Continuous Process Optimization",
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50 h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://media.istockphoto.com/id/1698710873/photo/automation-software-technology-process-system.jpg?s=612x612&w=0&k=20&c=LD3dmRbyPIkD8TkmWsJDWN-gcpHSADUgFqWWqiSkvFI="
                          alt="Professional working on automation solutions"
                          className="w-full h-full object-fill"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="scalability">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Future-Ready Scalable Architecture</h3>
                      <p className="text-gray-600 mb-6">
                        Build AI systems that grow with your business, handling increased data volumes and user demands while maintaining peak performance and cost efficiency.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Elastic Infrastructure Design",
                          "Microservices Architecture Implementation",
                          "Global Content Delivery Networks",
                          "Intelligent Caching Strategies",
                          "Performance Monitoring and Analytics",
                          "Automated Scaling Protocols",
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50 h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=300&fit=crop"
                          alt="Advanced AI robot representing scalable technology"
                          className="w-full h-full object-fill"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                  Benefits
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Unlock the power of AI with our Implementation services
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5 mr-3" />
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
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
              >
                <div className="mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop"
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
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 transition-all text-white font-medium shadow-lg rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Schedule a Free Consultation</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our AI Implementation approach</h2>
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
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    {index < 6 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-blue-600 bg-opacity-30 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="bg-white rounded-xl p-6 flex-grow shadow-lg border border-gray-100">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">{phase.step}</h3>
                    <p className="text-gray-600">{phase.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Implement AI solutions for your business?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our AI implementation experts to discuss your project requirements and learn how we can help you achieve your AI goals.
              </p>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
                <Link to="/contact">
                <ArrowRight className="ml-2 h-5 w-5" /></Link>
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
