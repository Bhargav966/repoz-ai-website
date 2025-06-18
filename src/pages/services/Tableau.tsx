
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, BarChart3, ArrowUpRight, LayoutDashboard, Cloud, Database, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Tableau = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Tableau Next",
      description: "Modernize your Tableau environment with the latest features and capabilities.",
      icon: <LayoutDashboard className="h-6 w-6 text-repoz-blue" />,
      link: "/services/tableau/next"
    },
    {
      title: "Server to Cloud Migration",
      description: "Seamlessly transition from Tableau Server to Tableau Cloud for enhanced scalability and reduced maintenance.",
      icon: <Cloud className="h-6 w-6 text-repoz-blue" />,
      link: "/services/tableau/migration"
    },
    {
      title: "Tableau Accelerators",
      description: "Fast-track your analytics with our pre-built dashboards and templates for common business scenarios.",
      icon: <BarChart3 className="h-6 w-6 text-repoz-blue" />,
      link: "/services/tableau/accelerators"
    },
    {
      title: "Consulting Services",
      description: "Expert guidance on Tableau strategy, governance, architecture, and best practices.",
      icon: <Users className="h-6 w-6 text-repoz-blue" />,
      link: "/services/tableau/consulting"
    },
    {
      title: "Custom Dashboard Development",
      description: "Bespoke dashboard design and development tailored to your specific business needs.",
      icon: <Database className="h-6 w-6 text-repoz-blue" />,
      link: "/services/tableau/development"
    },
    {
      title: "Tableau Gallery",
      description: "Browse our showcase of innovative Tableau solutions and implementations across industries.",
      icon: <ArrowUpRight className="h-6 w-6 text-repoz-blue" />,
      link: "/services/tableau/gallery"
    }
  ];

  const benefits = [
    "Maximize ROI on your Tableau investment",
    "Accelerate time-to-insight with optimized dashboards",
    "Ensure best practices for scalability and governance",
    "Enable data-driven decision making across your organization",
    "Reduce dashboard development time by up to 60%",
    "Seamless integration with your existing data ecosystem"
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
                Tableau Services
              </motion.span>
              <motion.h1 
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 "
              >
                Maximize the value of your <span className="text-blue-600">Tableau</span> investment
              </motion.h1>
              <motion.p 
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our comprehensive Tableau services help organizations implement, optimize, and scale their data visualization capabilities.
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
                  <Link to="/contact">Schedule a Free Consultation</Link>
                </Button>
                <Button 
                  asChild
                  size="lg" 
                  variant="outline" 
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link to="/services/tableau/gallery">
                    View Tableau Gallery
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Tableau Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From implementation to optimization, we offer a full range of services to help you succeed with Tableau.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Featured Tableau solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our specialized Tableau implementations tailored for different industries and business needs.
              </p>
            </div>

            <Tabs defaultValue="finance" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="finance" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Finance</TabsTrigger>
                <TabsTrigger value="healthcare" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Healthcare</TabsTrigger>
                <TabsTrigger value="retail" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Retail</TabsTrigger>
                <TabsTrigger value="manufacturing" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Manufacturing</TabsTrigger>
              </TabsList>

              <TabsContent value="finance">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Financial Performance Analytics</h3>
                      <p className="text-gray-600 mb-6">
                        Comprehensive financial analytics dashboard providing real-time insights into revenue, profitability, cash flow, and risk metrics. Enables CFOs and finance teams to make data-driven decisions with interactive KPI tracking and automated reporting.
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        {[
                          "Revenue & Profitability Analysis",
                          "Cash Flow Forecasting & Management",
                          "Budget vs Actual Performance",
                          "Financial Risk Assessment",
                          "Regulatory Compliance Reporting",
                          "Interactive P&L Statements"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&h=300&fit=crop"
                          alt="Financial analytics dashboard"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="healthcare">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Healthcare Analytics & Patient Outcomes</h3>
                      <p className="text-gray-600 mb-6">
                        Advanced healthcare analytics solution tracking patient outcomes, clinical performance, and operational efficiency. Helps healthcare providers improve care quality, reduce costs, and enhance patient satisfaction through data-driven insights.
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        {[
                          "Patient Satisfaction & Experience Analytics",
                          "Clinical Workflow Optimization",
                          "Care Pathway Effectiveness",
                          "Operational Cost Reduction",
                          "Patient Safety & Compliance Monitoring",
                          "Appointment & Wait Time Analysis"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80"
                          alt="Healthcare analytics dashboard"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            console.log('Healthcare image failed to load');
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop&auto=format';
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="retail">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Retail Intelligence & Customer Analytics</h3>
                      <p className="text-gray-600 mb-6">
                        Comprehensive retail analytics platform providing insights into sales performance, customer behavior, inventory management, and market trends. Empowers retailers to optimize pricing, improve customer experience, and maximize profitability.
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        {[
                          "Sales Performance & Trend Analysis",
                          "Customer Behavior & Segmentation",
                          "Inventory Optimization & Turnover",
                          "Price Elasticity & Optimization",
                          "Campaign Effectiveness Tracking",
                          "Seasonal Demand Forecasting"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop"
                          alt="Retail analytics dashboard"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="manufacturing">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="p-8 md:p-10">
                      <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Manufacturing Intelligence & Operations</h3>
                      <p className="text-gray-600 mb-6">
                        Advanced manufacturing analytics solution providing real-time visibility into production processes, quality control, and supply chain operations. Helps manufacturers optimize efficiency, reduce downtime, and improve product quality.
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        {[
                          "Production Efficiency Monitoring",
                          "Quality Control & Defect Analysis",
                          "Equipment Performance & Maintenance",
                          "Supply Chain Visibility",
                          "Cost Analysis & Optimization",
                          "Predictive Maintenance Scheduling"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                      <div className="w-full h-64 bg-white rounded-lg shadow-sm overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1565514158740-c9d4ac5b6e7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80"
                          alt="Manufacturing analytics dashboard"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            console.log('Manufacturing image failed to load');
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=300&fit=crop&auto=format';
                          }}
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
                  Why choose our Tableau services?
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
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                    alt="Tableau dashboard" 
                    className="rounded-lg w-full object-cover h-64 transition transform-transition hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to elevate your Tableau capabilities?</h3>
                  <p className="text-gray-600 mb-4">
                    Our Tableau experts are ready to help you unlock the full potential of your data visualization platform.
                  </p>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                       hover:from-[#0056b3] hover:to-[#007BFF]
                                       transition-all text-white font-medium
                                       shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                       rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Schedule a Free Consultation</Link>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a proven methodology to deliver successful Tableau implementations and optimizations.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                { 
                  step: "Assessment", 
                  description: "We evaluate your current Tableau environment, data sources, and business requirements to understand your needs."
                },
                { 
                  step: "Strategy", 
                  description: "We develop a tailored strategy for implementation, migration, or optimization based on your specific goals."
                },
                { 
                  step: "Implementation", 
                  description: "Our experts execute the plan, implementing best practices and ensuring optimal performance."
                },
                { 
                  step: "Knowledge Transfer", 
                  description: "We provide comprehensive training and documentation to ensure your team can maintain and extend the solution."
                },
                { 
                  step: "Ongoing Support", 
                  description: "We offer continuous support to help you adapt to evolving business needs and maximize long-term value."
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
                    {index < 4 && (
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
              <h2 className="text-3xl font-bold mb-6">Ready to transform your Tableau experience?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our Tableau experts to learn how we can help you maximize the value of your data visualization platform.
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

export default Tableau;
