
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Database, BarChart3, Briefcase, BrainCircuit, ArrowUpRight, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const StrategyPage = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Strategy Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-gray-900 mb-6"
              >
                Shape your future with expert <span className="text-blue-600">Strategic</span> guidance
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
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
                  className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium shadow-lg rounded-full px-8 py-3"
                >
                  <Link to="/contact">Schedule a Free Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300 rounded-full px-8 py-3"
                >
                  <Link to="/contact">
                    Learn More About Our Strategic Expertise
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
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Strategic Capabilities</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of strategic services to guide your business towards success.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                {...fadeIn}
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg group"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <Lightbulb className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Business Strategy Development</h3>
                <p className="text-gray-600 mb-6">
                  Craft a robust business strategy that defines your vision, mission, and long-term objectives.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg group"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Market Analysis & Insights</h3>
                <p className="text-gray-600 mb-6">
                  Gain deep insights into market trends, competitive landscapes, and customer behavior to inform your strategic decisions.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg group"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <Briefcase className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Competitive Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Develop strategies to differentiate your business, build sustainable competitive advantages, and enhance market positioning.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg group"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <Database className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Growth Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Identify and implement strategies for business expansion, market penetration, and revenue growth.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg group"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <BrainCircuit className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Innovation Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Foster a culture of innovation and develop strategies to drive new product development, service enhancements, and process improvements.
                </p>
              </motion.div>

              <motion.div
                {...fadeIn}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg group"
              >
                <div className="mb-4 p-2 bg-blue-50 inline-block rounded-lg">
                  <ArrowUpRight className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Digital Transformation Strategy</h3>
                <p className="text-gray-600 mb-6">
                  Develop a roadmap for digital transformation, leveraging technology to enhance business processes, customer experiences, and overall efficiency.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Strategic Development Framework</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our comprehensive approach to strategic planning and implementation across different business dimensions.
              </p>
            </div>

            <Tabs defaultValue="vision" className="w-full">
              <TabsList className="flex justify-center mb-8 bg-white">
                <TabsTrigger value="vision" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Vision & Goals</TabsTrigger>
                <TabsTrigger value="analysis" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Market Analysis</TabsTrigger>
                <TabsTrigger value="competitive" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Competitive Edge</TabsTrigger>
                <TabsTrigger value="innovation" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Innovation</TabsTrigger>
              </TabsList>

              <TabsContent value="vision">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Vision Setting & Goal Alignment</h3>
                      <p className="text-gray-600 mb-6">
                        We help you craft a compelling vision that inspires your organization and aligns all stakeholders toward common strategic objectives. Our approach ensures your vision translates into actionable goals.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Vision Statement Development",
                          "Mission Alignment",
                          "SMART Goal Setting",
                          "Stakeholder Mapping",
                          "Values Integration",
                          "Success Metrics Definition"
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
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLv8p3--8Xsq717EALIG_fukXDlS1hwZJzoQ&s"
                          alt="Vision and goal setting"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="analysis">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Comprehensive Market Analysis</h3>
                      <p className="text-gray-600 mb-6">
                        Our deep market analysis provides critical insights into industry trends, customer behavior, and emerging opportunities to inform your strategic decisions and market positioning.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Industry Trend Analysis",
                          "Customer Segmentation",
                          "Market Size Assessment",
                          "Opportunity Identification",
                          "Risk Factor Analysis",
                          "Regulatory Environment Review"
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
                          alt="Market analysis dashboard"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="competitive">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Competitive Advantage Development</h3>
                      <p className="text-gray-600 mb-6">
                        We help you identify and build sustainable competitive advantages that differentiate your business in the marketplace and create long-term value for your customers.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Competitive Landscape Mapping",
                          "Differentiation Strategy",
                          "Value Proposition Design",
                          "Competitive Intelligence",
                          "Barrier to Entry Analysis",
                          "Market Positioning Strategy"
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
                          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&h=300&fit=crop"
                          alt="Competitive strategy planning"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="innovation">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">Innovation & Growth Strategy</h3>
                      <p className="text-gray-600 mb-6">
                        We foster innovation culture and develop strategies for sustainable growth through new product development, service innovation, and process optimization.
                      </p>

                      <div className="space-y-3 mb-6">
                        {[
                          "Innovation Framework Design",
                          "R&D Strategy Development",
                          "Product Roadmap Planning",
                          "Technology Assessment",
                          "Partnership Strategy",
                          "Innovation Metrics & KPIs"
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
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWMTG2BR1Qddug2MA_kiJRk0pBR3cKHoigVw&s"
                          alt="Innovation and technology strategy"
                          className="w-full h-full object-cover"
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
                <span className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                  Benefits
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Develop a winning Strategy with our expert guidance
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
                className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm"
              >
                <div className="mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop"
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
                    className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium shadow-lg rounded-full px-8 py-3"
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
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Strategy Development Approach</h2>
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
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    {index < 6 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-blue-200 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="bg-white rounded-xl p-6 flex-grow border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">{phase.step}</h3>
                    <p className="text-gray-600">{phase.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to develop a winning Strategy for your business?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our strategy experts to discuss your business goals and learn how we can help you chart a course for success.
              </p>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 transition-colors rounded-full px-8 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
                <Link to="/contact"><ArrowRight className="ml-2 h-5 w-5" /></Link>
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

export default StrategyPage;
