
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart3, Lightbulb, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ManufacturingAnalytics = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-8xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Manufacturing Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 "
              >
                Optimize Production and Quality with <span className="text-blue-600">Manufacturing Analytics</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Transform your manufacturing data into actionable insights to improve production efficiency, reduce downtime, enhance product quality, and optimize supply chain operations.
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
                  Discuss Your Manufacturing Analytics Needs
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Explore Manufacturing Analytics Insights
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions - Manufacturing Analytics */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Manufacturing Analytics Solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our comprehensive suite of manufacturing analytics solutions designed to optimize your production processes and outcomes.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Predictive Maintenance and Asset Management</h3>
                  <p className="text-gray-600 mb-6">
                    Leverage data to predict equipment failures, optimize maintenance schedules, and minimize costly downtime, ensuring smooth and efficient operations.
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      "Equipment Failure Prediction",
                      "Anomaly Detection in Machine Data",
                      "Optimized Maintenance Scheduling",
                      "Asset Performance Monitoring",
                      "Root Cause Analysis of Downtime",
                      "Wear and Tear Analysis",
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
                    <Settings className="h-20 w-20 text-repoz-blue opacity-70" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Detailed Solution Description */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock Deeper Insights with Manufacturing Analytics</h2>
              <p className="text-lg text-gray-600">
                Our manufacturing analytics services provide the capabilities you need to understand your production processes from every angle, enabling smarter decisions and improved efficiency.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Quality Control and Defect Analysis</h3>
                <p className="text-gray-600 mb-6">
                  Identify patterns and predict potential quality issues early in the production cycle, reducing defects and improving overall product quality and customer satisfaction.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Production Optimization and Efficiency Improvement</h3>
                <p className="text-gray-600 mb-6">
                  Analyze production data to identify bottlenecks, optimize resource allocation, and improve overall equipment effectiveness (OEE) for increased output and reduced costs.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Supply Chain Analytics and Forecasting</h3>
                <p className="text-gray-600 mb-6">
                  Gain visibility into your supply chain, forecast demand accurately, and optimize inventory levels to minimize disruptions and ensure timely delivery of raw materials and finished goods.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Energy Consumption and Sustainability Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Monitor and analyze energy consumption patterns to identify opportunities for reducing energy costs and improving sustainability efforts within your manufacturing operations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features and Benefits */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Features & Benefits of Manufacturing Analytics</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the powerful features and advantages our manufacturing analytics solutions offer to optimize your operations.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Operational Efficiency</h3>
                <p className="text-gray-600">Optimize production processes and resource utilization for maximum efficiency.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Reduced Downtime</h3>
                <p className="text-gray-600">Predict and prevent equipment failures to minimize costly production interruptions.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Product Quality</h3>
                <p className="text-gray-600">Identify and address quality issues early to reduce defects and improve customer satisfaction.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimized Supply Chain</h3>
                <p className="text-gray-600">Improve forecasting and inventory management for a more resilient supply chain.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Data-Driven Decision Making</h3>
                <p className="text-gray-600">Make informed decisions based on real-time data and actionable insights.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Cost Reduction</h3>
                <p className="text-gray-600">Identify areas for cost savings through process optimization and resource management.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Strong Manufacturing Analytics */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The Power of Effective Manufacturing Analytics</h2>
              <p className="text-lg text-gray-600">
                Unlock significant advantages for your manufacturing operations by leveraging the power of data-driven insights.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Increase Production Output</h3>
                <p className="text-gray-600 mb-4">Optimize processes and reduce bottlenecks to maximize your manufacturing output.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Lower Operating Costs</h3>
                <p className="text-gray-600 mb-4">Identify inefficiencies and optimize resource allocation to significantly reduce operational expenses.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improve Product Quality</h3>
                <p className="text-gray-600 mb-4">Proactively identify and address quality issues, leading to higher customer satisfaction and reduced waste.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhance Supply Chain Resilience</h3>
                <p className="text-gray-600 mb-4">Gain better visibility into your supply chain to anticipate disruptions and optimize inventory levels.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Optimize Your Manufacturing Processes with Powerful Analytics</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our manufacturing analytics experts today to discover how we can help you transform your production data into tangible results.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Explore Manufacturing Analytics Solutions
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

export default ManufacturingAnalytics;