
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
                Optimize production and quality with <span className="text-blue-600">Manufacturing Analytics</span>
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
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                            hover:from-[#0056b3] hover:to-[#007BFF]
                            transition-all text-white font-medium
                            shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                            rounded-full px-6 py-3"
                >
                  <Link to="/contact">Discuss Your Manufacturing Analytics Needs</Link>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Manufacturing analytics solutions</h2>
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
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Predictive maintenance and asset management</h3>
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
                    <img src="data:image/jpeg;base64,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" alt="Manufacturing Analytics" className="w-full h-64 object-cover transition transform-transition hover:scale-105" />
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock deeper insights with Manufacturing analytics</h2>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features & benefits of Manufacturing analytics</h2>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The power of effective Manufacturing analytics</h2>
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
              <h2 className="text-3xl font-bold mb-6">Optimize your Manufacturing processes with powerful analytics</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our manufacturing analytics experts today to discover how we can help you transform your production data into tangible results.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Explore Manufacturing Analytics Solutions</Link>
                <Link to="/contact"><ArrowRight className="ml-2 h-5 w-5" /></Link>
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