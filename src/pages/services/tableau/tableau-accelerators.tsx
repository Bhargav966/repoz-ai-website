import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Rocket, Lightbulb, Clock, TrendingUp, Server, ArrowRightLeft } from "lucide-react";

const TableauAccelerators = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const benefits = [
    "Rapid Deployment and Faster Time-to-Insights",
    "Leverage Industry Best Practices and Proven Designs",
    "Cost-Effective Solution Compared to Custom Development",
    "Consistent and Standardized Dashboards",
    "Easy Customization to Fit Specific Business Needs",
    "Improved Data Understanding and Decision-Making",
  ];

  const whatAreAcceleratorsPoints = [
    "Pre-built Tableau workbooks and dashboards designed for specific use cases.",
    "Developed based on industry best practices and common business scenarios.",
    "Ready to connect to your data sources with minimal configuration.",
    "Provide a starting point for analysis, saving significant development time.",
    "Cover a wide range of areas, from sales and marketing to finance and operations.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">

        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-5xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Tableau Accelerators
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock insights faster with <span className="text-blue-600">Tableau Accelerators</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Jumpstart your data analysis with our library of pre-built Tableau dashboards and workbooks, designed to deliver rapid insights.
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
                  <Link to="/contact">Explore Our Accelerator Library</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/services/tableau">
                    Learn More About Our Tableau Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What are Tableau Accelerators Section */}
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
                  What are Accelerators?
                </span>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  Pre-Built Tableau solutions for instant insights
                </h2>
                <div className="space-y-4">
                  {whatAreAcceleratorsPoints.map((point, index) => (
                    <div key={index} className="flex items-start">
                      <Lightbulb className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                      <p className="text-gray-600">{point}</p>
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
                <div className="mb-6 flex justify-center">
                  <img src="https://lets-viz.com/wp-content/uploads/2023/04/Tableau-Solutions.png" alt="TableauAccelerators" className="transition transform-transition hover:scale-105 rounded-lg" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to accelerate your analysis?</h3>
                  <p className="text-gray-600 mb-4">
                    Our accelerators are designed to get you started with data exploration immediately.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    <Link to="/contact">View Available Accelerators</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key benefits of using Tableau accelerators</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover the advantages of leveraging pre-built Tableau solutions for your data needs.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <Clock className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Save Time and Resources</h3>
                <p className="text-gray-600">Reduce development time and effort with ready-to-use dashboards.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <TrendingUp className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Improve Data Insights</h3>
                <p className="text-gray-600">Gain valuable insights quickly and make data-driven decisions.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <CheckCircle2 className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Ensure Consistency</h3>
                <p className="text-gray-600">Maintain a consistent look and feel across your Tableau dashboards.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Learn Best Practices</h3>
                <p className="text-gray-600">Utilize dashboards built with Tableau best practices in mind.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <ArrowRightLeft className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Easy to Customize</h3>
                <p className="text-gray-600">Adapt accelerators to your specific data sources and requirements.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <Server className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Wide Range of Solutions</h3>
                <p className="text-gray-600">Find accelerators for various industries and functional areas.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to accelerate your Tableau journey?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Explore our extensive library of Tableau Accelerators and start gaining insights from your data faster than ever before.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Discover Tableau Accelerators</Link>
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

export default TableauAccelerators;