import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const StrategyPage = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const strategyData = {
    title: "Strategy",
    href: "/services/ai-consulting/strategy",
    icon: Lightbulb,
    children: [], // No specific sub-services listed for Strategy
    imageSrc: "/images/strategy.svg", // You might need a specific image for Strategy
  };

  const benefits = [
    "Develop a clear and actionable strategy aligned with your business goals.",
    "Identify new opportunities and potential challenges in the market.",
    "Gain a competitive edge through innovative strategic thinking.",
    "Improve resource allocation and decision-making with a strategic roadmap.",
    "Enhance organizational alignment and focus on key priorities.",
    "Adapt to market changes and future-proof your business.",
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
                Strategy Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Shape your future with expert <span className="text-blue-600">Strategic</span> guidance
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our strategy consulting services provide the insights and frameworks to develop winning strategies that drive growth and achieve your business objectives.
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
                    Learn More About Our Strategic Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid (Adjusted for Strategy Focus) */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Strategic capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of strategic services to guide your business towards success.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Adapted grid items for Strategy */}
              <motion.div
                {...fadeIn}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <Lightbulb className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Business Strategy Development</h3>
                <p className="text-gray-600 mb-6">
                  Craft a robust business strategy that defines your vision, mission, and long-term objectives.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <BarChart3 className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Market Analysis & Insights</h3>
                <p className="text-gray-600 mb-6">
                  Gain deep insights into market trends, competitive landscapes, and customer behavior to inform your strategic decisions.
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
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Competitive Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Develop strategies to differentiate your business, build sustainable competitive advantages, and enhance market positioning.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <Database className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Growth Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Identify and implement strategies for business expansion, market penetration, and revenue growth.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.4 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <BrainCircuit className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Innovation Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Foster a culture of innovation and develop strategies to drive new product development, service enhancements, and process improvements.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.5 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
              >
                <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                  <ArrowUpRight className="h-6 w-6 text-repoz-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">Digital Transformation Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Develop a roadmap for digital transformation, leveraging technology to enhance business processes, customer experiences, and overall efficiency.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key aspects of Strategy development</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the critical elements involved in successfully crafting and implementing effective strategies for your organization.
              </p>
            </div>

            <Tabs defaultValue="planning" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="planning" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Planning</TabsTrigger>
                <TabsTrigger value="analysis" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Analysis</TabsTrigger>
                <TabsTrigger value="execution" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Execution</TabsTrigger>
                <TabsTrigger value="adaptation" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Adaptation</TabsTrigger>
              </TabsList>

              {["planning", "analysis", "execution", "adaptation"].map((aspect) => (
                <TabsContent key={aspect} value={aspect}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Focused approach to {aspect.charAt(0).toUpperCase() + aspect.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {aspect === "planning" && "We help you define clear objectives, establish priorities, and develop a strategic roadmap for your business."}
                          {aspect === "analysis" && "Our team conducts thorough market research, competitive analysis, and internal assessments to provide valuable insights for strategic decision-making."}
                          {aspect === "execution" && "We assist you in translating your strategic plans into actionable steps and ensuring effective implementation across your organization."}
                          {aspect === "adaptation" && "We help you build agile strategies that can evolve with market dynamics and ensure long-term sustainability."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            aspect === "planning" ? "Goal Setting & Alignment" :
                              aspect === "analysis" ? "SWOT Analysis" :
                                aspect === "execution" ? "Project Management" :
                                  "Change Management",

                            aspect === "planning" ? "Strategic Roadmapping" :
                              aspect === "analysis" ? "Competitive Benchmarking" :
                                aspect === "execution" ? "Resource Allocation" :
                                  "Risk Assessment & Mitigation",

                            aspect === "planning" ? "Scenario Planning" :
                              aspect === "analysis" ? "Customer Segmentation" :
                                aspect === "execution" ? "Performance Monitoring" :
                                  "Continuous Improvement",

                            "Stakeholder Engagement",
                            "Communication Strategy",
                            "KPI Definition",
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
                          <Lightbulb className="h-20 w-20 text-repoz-blue opacity-70" />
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
                  Develop a winning Strategy with our expert guidance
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
                    src="https://img.freepik.com/free-photo/engineers-brainstorming-ways-use-ai_482257-84889.jpg?semt=ais_items_boosted&w=740"
                    alt="Strategy development process"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to define a clear path for your business?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced strategy consultants are ready to help you craft and implement effective strategies.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Strategy development approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured and collaborative approach to develop effective and sustainable strategies for your business.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Assessment",
                  description: "We begin by understanding your current business state, market position, and strategic challenges through in-depth analysis and discussions.",
                },
                {
                  step: "Market & Competitive Analysis",
                  description: "We conduct thorough research to identify market trends, understand your competitive landscape, and uncover potential opportunities.",
                },
                {
                  step: "Goal Definition & Objective Setting",
                  description: "We work with you to define clear, measurable, achievable, relevant, and time-bound (SMART) goals and objectives.",
                },
                {
                  step: "Strategy Formulation",
                  description: "Based on our analysis and your objectives, we develop a tailored strategy that outlines the best course of action for your business.",
                },
                {
                  step: "Roadmap & Action Planning",
                  description: "We create a detailed roadmap and action plan, outlining the specific initiatives, timelines, and resources required for strategy implementation.",
                },
                {
                  step: "Implementation Support",
                  description: "We provide ongoing support and guidance to ensure the successful execution of your strategic plan.",
                },
                {
                  step: "Monitoring & Evaluation",
                  description: "We help you establish key performance indicators (KPIs) and monitor progress to ensure your strategy is delivering the desired results.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to develop a winning Strategy for your business?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our strategy experts to discuss your business goals and learn how we can help you chart a course for success.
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

export default StrategyPage;