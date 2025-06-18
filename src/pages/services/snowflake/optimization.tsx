import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronLeft, Settings } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Optimization = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const snowflakeData = {
    title: "Snowflake",
    href: "/services/snowflake",
    imageSrc: "/images/snowflake.svg",
    children: [
      { title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Settings },
      { title: "Implementation", href: "/services/snowflake/implementation", icon: Settings },
      { title: "Optimization", href: "/services/snowflake/optimization", icon: Settings },
      // You might include other relevant children here if needed for navigation
    ],
  };

  const benefits = [
    "Improve query performance and reduce execution times.",
    "Optimize resource utilization and lower operational costs.",
    "Enhance data loading and transformation efficiency.",
    "Fine-tune your Snowflake configuration for peak performance.",
    "Proactive monitoring and identification of optimization opportunities.",
    "Ensure scalability and cost-effectiveness as your data grows.",
  ];

  const optimizationDetails = {
  performance: {
    title: "Performance Tuning",
    description: "Analyze query patterns and data models to implement strategies for faster execution and reduced latency.",
    features: [
      "Query Optimization Techniques",
      "Indexing & Clustering Strategies",
      "Materialized Views Implementation",
      "Advanced Caching Mechanisms",
      "Concurrency Scaling",
      "Performance Benchmarking"
    ],
    imageSrc: "https://seemoredata.io/wp-content/uploads/2025/02/seemore-blog-posts-1-625x400.png"
  },
  cost: {
    title: "Cost Optimization",
    description: "Identify resource inefficiencies and implement controls to minimize Snowflake spend without sacrificing performance.",
    features: [
      "Warehouse Sizing & Scheduling",
      "Auto-Suspend/Resume Configuration",
      "Storage Compression Strategies",
      "Cost Monitoring & Alerts",
      "Usage Pattern Analysis",
      "Budget Governance"
    ],
    imageSrc: "https://cdn.ezo.io/wp-content/uploads/2024/06/IT-cost-optimization-.jpg"
  },
  efficiency: {
    title: "Efficiency Enhancements",
    description: "Streamline data pipelines and workflows to reduce processing times and improve resource utilization.",
    features: [
      "Automated Workload Management",
      "Streamlined ETL/ELT Pipelines",
      "Task Chaining & Orchestration",
      "Data Partitioning & Clustering",
      "Snowpipe Continuous Loading",
      "Operational Dashboards"
    ],
    imageSrc: "https://media.istockphoto.com/id/1163059774/photo/business-process-management-and-workflow-automation-diagram-with-gears-and-icons-with.jpg?s=612x612&w=0&k=20&c=ha1pZurCmqUX_msU8fVNZLqLfYeArWAZktHBQPgVZiU="
  },
  scalability: {
    title: "Scalability Assurance",
    description: "Design your Snowflake architecture to handle growing data volumes and concurrent users without risk of slowdown.",
    features: [
      "Multi-Cluster Warehouse Setup",
      "Auto-Scale Configuration",
      "Resource Governor Policies",
      "Cross-Region Replication",
      "High Availability Design",
      "Load Balancing"
    ],
    imageSrc: "https://www.nvish.com/wp-content/uploads/2022/02/Scalability-Assurance-jpg.webp"
  }
};

const fadeConfig = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};
  // Directly define the description for Optimization
  const optimizationDescription = "Our Snowflake optimization services are designed to maximize the performance and efficiency of your cloud data platform.";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-5xl mx-auto text-center">
              <motion.div
                {...fadeIn}
                className="flex justify-center items-center mb-4"
              >
                
              </motion.div>
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Snowflake Optimization
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Maximize your <span className="text-blue-600">Snowflake</span> performance and efficiency
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert Snowflake optimization services help you fine-tune your data platform to achieve optimal performance, reduce costs, and enhance your analytics capabilities.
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
                  <Link  to="/contact">
                    Contact Us for Optimization Solutions
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Single Service Detail */}
        <section className="py-16">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Optimization Service</h2>
              <p className="text-lg text-gray-600">
                {optimizationDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Optimization Focus Areas</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the areas where we drive measurable improvements.
              </p>
            </div>

            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.keys(optimizationDetails).map(key => (
                  <TabsTrigger key={key} value={key} className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">
                    {optimizationDetails[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.entries(optimizationDetails).map(([key, { title, description, features, imageSrc }]) => (
                <TabsContent key={key} value={key}>
                  <motion.div {...fadeConfig} transition={{ duration: 0.5 }} className="glass-card rounded-xl overflow-hidden">
                    <div className="grid md:grid-cols-2">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">{title}</h3>
                        <p className="text-gray-600 mb-6">{description}</p>
                        <div className="space-y-3 mb-6">
                          {features.map((f, i) => (
                            <div key={i} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue mt-0.5 mr-3" />
                              <span className="text-gray-700">{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue p-8 flex items-center justify-center">
                        <img src={imageSrc} alt={title} className="w-full h-64 object-cover" />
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
                  Why choose our Snowflake Optimization services?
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
                    src="https://vnbconsulting.com/wp-content/uploads/2024/02/qtq80-ccIMls.jpeg"
                    alt="Snowflake platform"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to optimize your Snowflake environment?</h3>
                  <p className="text-gray-600 mb-4">
                    Our Snowflake optimization experts are here to analyze your current setup and implement strategies to improve performance and reduce costs.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Snowflake Optimization Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a data-driven and iterative approach to optimize your Snowflake environment for maximum efficiency and performance.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Performance Assessment",
                  description: "We conduct a thorough analysis of your current Snowflake usage patterns, query performance, and resource consumption.",
                },
                {
                  step: "Optimization Strategy Development",
                  description: "Based on our assessment, we develop a customized optimization strategy tailored to your specific needs and goals.",
                },
                {
                  step: "Implementation & Tuning",
                  description: "Our experts implement the recommended optimizations, including query tuning, warehouse resizing, and data modeling adjustments.",
                },
                {
                  step: "Monitoring & Continuous Improvement",
                  description: "We set up monitoring tools and processes to track performance and identify ongoing opportunities for optimization.",
                },
                {
                  step: "Cost Management",
                  description: "We provide recommendations and implement strategies to help you effectively manage and reduce your Snowflake costs.",
                },
                {
                  step: "Knowledge Transfer",
                  description: "We ensure your team understands the implemented optimizations and best practices for maintaining a high-performing Snowflake environment.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to optimize your Snowflake performance?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Snowflake optimization experts to discuss your specific needs and learn how we can help you achieve peak performance and cost efficiency.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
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

export default Optimization;