import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AITransformationPage = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const aiTransformationData = {
    title: "AI Transformation",
    href: "/services/ai-consulting/transformation",
    icon: ArrowUpRight,
    children: [], // No specific sub-services listed for AI Transformation
    imageSrc: "/images/ai-transformation.svg" // You might need a specific image for AI Transformation
  };

  const benefits = [
    "Reimagine your business processes with the power of AI.",
    "Unlock new revenue streams and business models through AI-driven innovation.",
    "Enhance customer experiences with personalized and intelligent interactions.",
    "Improve operational efficiency and reduce costs through automation.",
    "Gain a competitive edge by leveraging the latest AI technologies.",
    "Foster a data-driven culture across your organization.",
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
                AI Transformation Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Embark on your <span className="text-blue-600">AI Transformation</span> journey with our expertise
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our AI transformation services provide a comprehensive approach to integrate artificial intelligence into your core business functions, driving innovation and growth.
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
                    Learn More About Our AI Transformation Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid (Adjusted for AI Transformation Focus) */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our comprehensive AI Transformation services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We provide end-to-end AI transformation services to help you navigate the complexities of AI adoption and achieve tangible business outcomes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Since there are no specific children in the data, we can adapt this section */}
              <motion.div
                {...fadeIn}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <ArrowUpRight className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">AI Strategy Development</h3>
                <p className="text-gray-600 mb-6">
                  Define your AI vision, identify key opportunities, and build a strategic roadmap for successful AI integration across your organization.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <Code className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">AI Solution Implementation</h3>
                <p className="text-gray-600 mb-6">
                  Design, develop, and deploy custom AI solutions tailored to your specific business needs, leveraging the latest technologies.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <Briefcase className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Change Management & Adoption</h3>
                <p className="text-gray-600 mb-6">
                  Facilitate the adoption of AI within your organization through comprehensive change management strategies and training programs.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key elements of AI Transformation</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Understand the core components that drive a successful AI transformation within your organization.
              </p>
            </div>

            <Tabs defaultValue="vision" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="vision" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Clear AI Vision</TabsTrigger>
                <TabsTrigger value="data" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Robust Data Infrastructure</TabsTrigger>
                <TabsTrigger value="talent" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Skilled Talent</TabsTrigger>
                <TabsTrigger value="technology" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Appropriate Technology</TabsTrigger>
              </TabsList>

              {["vision", "data", "talent", "technology"].map((element) => (
                <TabsContent key={element} value={element}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Building blocks for AI {element.charAt(0).toUpperCase() + element.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {element === "vision" && "A well-defined AI vision provides direction and alignment for your transformation efforts, ensuring everyone understands the goals and potential impact."}
                          {element === "data" && "A strong data infrastructure, including data governance, quality, and accessibility, is crucial for training and deploying effective AI models."}
                          {element === "talent" && "A team with the right skills in data science, machine learning, and AI ethics is essential for driving innovation and successful implementation."}
                          {element === "technology" && "Selecting and implementing the appropriate AI tools, platforms, and infrastructure is vital for scalability and performance."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            element === "vision" ? "Strategic Alignment" :
                              element === "data" ? "Data Governance and Quality" :
                                element === "talent" ? "Data Scientists and Engineers" :
                                  "Cloud Computing Platforms",

                            element === "vision" ? "Clear Objectives" :
                              element === "data" ? "Scalable Data Storage" :
                                element === "talent" ? "AI Ethicists and Strategists" :
                                  "Machine Learning Frameworks",

                            element === "vision" ? "Executive Buy-in" :
                              element === "data" ? "Data Integration Capabilities" :
                                element === "talent" ? "Domain Experts" :
                                  "AI Development Tools",

                            "Measurable Outcomes",
                            "Actionable Insights",
                            "Continuous Improvement",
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
                          <ArrowUpRight className="h-20 w-20 text-repoz-blue opacity-70" />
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
                  Why undergo AI Transformation with our guidance?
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
                    src="https://s7d9.scene7.com/is/image/shrm/ai-transformation-human-centered-approach?qlt=82&wid=576&ts=1739041239071&dpr=on,2.625"
                    alt="AI Transformation process"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to transform your business with the power of AI?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced AI consultants will partner with you to define your vision, implement solutions, and drive lasting transformation.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our AI Transformation methodology</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured methodology to ensure a successful and impactful AI transformation journey for your organization.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Assessment & Visioning",
                  description: "We begin by assessing your current state, identifying AI opportunities, and defining a clear AI vision aligned with your business goals.",
                },
                {
                  step: "Strategy & Planning",
                  description: "Our experts develop a comprehensive AI strategy and roadmap, outlining key initiatives, timelines, and resource allocation.",
                },
                {
                  step: "Pilot & Prototyping",
                  description: "We conduct pilot projects and build prototypes to validate AI solutions and demonstrate their potential value to your organization.",
                },
                {
                  step: "Implementation & Integration",
                  description: "We implement and integrate AI solutions into your existing systems and workflows, ensuring seamless operation and data flow.",
                },
                {
                  step: "Scaling & Optimization",
                  description: "We help you scale successful AI initiatives across your organization and continuously optimize their performance for maximum impact.",
                },
                {
                  step: "Governance & Ethics",
                  description: "We establish AI governance frameworks and ethical guidelines to ensure responsible and trustworthy AI adoption.",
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
                    {index < 5 && (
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
              <h2 className="text-3xl font-bold mb-6">Ready to initiate your AI Transformation?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our AI transformation experts to discuss your business needs and explore how we can guide you on your AI journey.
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

export default AITransformationPage;