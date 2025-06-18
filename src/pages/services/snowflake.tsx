import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Snowflakes = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const snowflakeData = {
    title: "Snowflake",
    href: "/services/snowflake",
    icon: Database,
    children: [
      { title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Database },
      { title: "Implementation", href: "/services/snowflake/implementation", icon: Code },
      { title: "Optimization", href: "/services/snowflake/optimization", icon: BarChart3 },
      { title: "Consulting", href: "/services/snowflake/consulting", icon: Briefcase }
    ],
    imageSrc: "/images/snowflake.svg"
  };

  const benefits = [
    "Scalable and elastic data warehousing in the cloud.",
    "Unified platform for data warehousing, data lakes, and data science.",
    "Pay-as-you-go pricing model for cost efficiency.",
    "Secure and compliant data storage and processing.",
    "Real-time analytics and insights for faster decision-making.",
    "Seamless integration with various data sources and tools.",
  ];

  const benefitDetails = {
  scalability: {
    title: "Scalability & Performance",
    description:
      "Scale your data warehouse up or down instantly without any downtime, and experience blazing-fast query performance.",
    features: [
      "Independent Scaling of Compute and Storage",
      "Automatic Workload Management",
      "Near-Zero Downtime for Scaling",
      "Enhanced Concurrency Handling",
      "Predictable Performance SLAs",
      "Advanced Query Acceleration"
    ],
    imageSrc: "https://gratasoftware.com/wp-content/uploads/2023/09/Blog-Post-Graphics.png"
  },
  flexibility: {
    title: "Flexibility & Ease of Use",
    description:
      "Load and analyze structured and semi-structured data with ease, and benefit from a user-friendly interface.",
    features: [
      "Support for Multiple Data Types (JSON, Avro, Parquet)",
      "Easy Data Sharing Across Accounts",
      "Built-in Data Transformation with Snowpipe",
      "Intuitive Web-Based Console",
      "Seamless Integration with BI Tools",
      "Powerful SQL Extensions"
    ],
    imageSrc: "https://images.fastcompany.com/image/upload/f_webp,q_auto,c_fit/wp-cms/uploads/2023/10/What_we_mean_when_we_say_ease_of_use.jpg"
  },
  cost: {
    title: "Cost Efficiency",
    description:
      "Optimize your data warehousing costs with Snowflake's unique pay-as-you-go model and independent scaling of compute and storage.",
    features: [
      "Pay-as-You-Go Pricing",
      "Automatic Suspends and Resumes",
      "Resource Monitors and Usage Alerts",
      "Cost Allocation Tags",
      "Optimized Storage Compression",
      "Detailed Billing Reports"
    ],
    imageSrc: "https://www.shutterstock.com/image-photo/cost-quality-control-business-strategy-600nw-2209440591.jpg"
  },
  security: {
    title: "Security & Compliance",
    description:
      "Protect your sensitive data with robust security features and meet industry compliance standards.",
    features: [
      "End-to-End Encryption",
      "Role-Based Access Control (RBAC)",
      "Network Isolation with Private Link",
      "Multi-Factor Authentication",
      "Dynamic Data Masking",
      "Comprehensive Audit Logging"
    ],
    imageSrc: "https://www.securitymagazine.com/ext/resources/2023/04/25/Compliance-regulations-graphic-Pixabay.JPG?1682450894"
  }
};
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
                Snowflake Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock the power of <span className="text-blue-600">Snowflake</span> for your data needs
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert Snowflake services help you leverage the platform's capabilities for data warehousing, analytics, and more, driving efficiency and insights for your business.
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
                    Learn More About Our Snowflake Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore our Snowflake services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a focused range of Snowflake services to help you achieve your specific data management and analytics objectives.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {snowflakeData.children.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    <service.icon className="h-6 w-6 text-repoz-blue" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600 mb-6">
                    {service.title === "Data Warehouse" && "Build a scalable and high-performance data warehouse in Snowflake to centralize your data."}
                    {service.title === "Implementation" && "Get expert assistance in setting up and configuring your Snowflake environment for optimal performance."}
                    {service.title === "Optimization" && "Fine-tune your Snowflake instance to maximize efficiency and reduce costs."}
                    {service.title === "Consulting" && "Leverage our deep Snowflake expertise for strategic guidance and best practices."}
                  </p>
                  
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Key benefits of Snowflake
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how Snowflake's innovative architecture can revolutionize your data strategy and analytics capabilities.
              </p>
            </div>

            <Tabs defaultValue="scalability" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.keys(benefitDetails).map((key) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white"
                  >
                    {benefitDetails[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.entries(benefitDetails).map(([key, detail]) => (
                <TabsContent key={key} value={key}>
                  <motion.div
                    {...fadeIn}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black ">
                          {detail.title}
                        </h3>
                        <p className="text-gray-600 mb-6">{detail.description}</p>

                        <div className="space-y-3 mb-6">
                          {detail.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                        <img
                          src={detail.imageSrc}
                          alt={detail.title}
                          className="w-full h-64 object-cover"
                        />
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
                  Why choose Snowflake for your data infrastructure?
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
                    src="https://blueorange.digital/wp-content/uploads/2024/05/Snowflake-blog.png"
                    alt="Snowflake platform"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to revolutionize your data strategy with Snowflake?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced Snowflake consultants are here to help you implement, optimize, and leverage the full potential of the platform for your business.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Snowflake implementation approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured and proven methodology to ensure successful Snowflake implementations tailored to your specific needs.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Assessment",
                  description: "We start by understanding your current data landscape, business requirements, and goals for leveraging Snowflake.",
                },
                {
                  step: "Solution Design & Planning",
                  description: "Our experts design a comprehensive Snowflake solution architecture that aligns with your specific use cases and performance needs.",
                },
                {
                  step: "Implementation & Configuration",
                  description: "We handle the complete implementation and configuration of your Snowflake environment, ensuring optimal setup and security.",
                },
                {
                  step: "Data Migration & Integration",
                  description: "We securely migrate your data from various sources to Snowflake and integrate it with your existing applications and workflows.",
                },
                {
                  step: "Optimization & Performance Tuning",
                  description: "We optimize your Snowflake instance for cost-efficiency and performance, ensuring you get the most out of your investment.",
                },
                {
                  step: "Training & Support",
                  description: "We provide thorough training to your team and offer ongoing support to ensure successful adoption and continuous improvement.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to harness the power of Snowflake?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Snowflake experts to discuss your data challenges and discover how we can help you achieve your business goals with Snowflake.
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

export default Snowflakes;