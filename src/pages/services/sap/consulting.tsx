import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight, Table2, Cloud, ExternalLink, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SAPConsulting = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const consultingData = {
    title: "SAP Consulting",
    href: "/services/sap/consulting",
    icon: Lightbulb,
    children: [
      { title: "SAP Implementation Consulting", href: "/services/sap/consulting/implementation", icon: Briefcase },
      { title: "SAP Optimization Consulting", href: "/services/sap/consulting/optimization", icon: BarChart3 },
      { title: "SAP Strategy Consulting", href: "/services/sap/consulting/strategy", icon: BrainCircuit }
    ],
    imageSrc: "/images/sap-consulting.svg" // You might need a specific image for this
  };

  const benefits = [
    "Gain expert guidance on your SAP journey.",
    "Optimize your SAP systems for peak performance.",
    "Develop a clear SAP strategy aligned with your business goals.",
    "Ensure successful SAP implementations and upgrades.",
    "Leverage the latest SAP innovations for competitive advantage.",
    "Reduce risks and maximize your SAP investment.",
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
                SAP Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Transform Your Business with Expert <span className="text-blue-600">SAP Consulting</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced SAP consultants provide strategic guidance and hands-on support to help you achieve your business objectives with SAP solutions.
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
                    Learn More About Our SAP Consulting Expertise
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore Our SAP Consulting Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a wide range of SAP consulting services to address your specific business needs and challenges.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {consultingData.children.map((service, index) => (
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
                    {service.title === "SAP Implementation Consulting" && "Expert guidance and support for implementing new SAP solutions or upgrading existing ones."}
                    {service.title === "SAP Optimization Consulting" && "Identify areas for improvement and optimize your SAP systems for better performance and efficiency."}
                    {service.title === "SAP Strategy Consulting" && "Develop a comprehensive SAP roadmap and strategy that aligns with your overall business objectives."}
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Benefits of SAP Consulting</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Leverage our SAP consulting expertise to drive innovation and achieve your business goals.
              </p>
            </div>

            <Tabs defaultValue="strategicGuidance" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="strategicGuidance" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Strategic Guidance</TabsTrigger>
                <TabsTrigger value="implementationExcellence" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Implementation Excellence</TabsTrigger>
                <TabsTrigger value="performanceOptimization" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Performance Optimization</TabsTrigger>
                <TabsTrigger value="innovationEnablement" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Innovation Enablement</TabsTrigger>
              </TabsList>

              {["strategicGuidance", "implementationExcellence", "performanceOptimization", "innovationEnablement"].map((benefitArea) => (
                <TabsContent key={benefitArea} value={benefitArea}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Empower Your SAP Initiatives with {benefitArea.charAt(0).toUpperCase() + benefitArea.slice(1).replace(/([A-Z])/g, ' $1').trim()}</h3>
                        <p className="text-gray-600 mb-6">
                          {benefitArea === "strategicGuidance" && "Receive expert advice and develop a clear roadmap for your SAP investments and initiatives."}
                          {benefitArea === "implementationExcellence" && "Ensure successful and timely implementation of SAP solutions with our experienced consultants."}
                          {benefitArea === "performanceOptimization" && "Identify bottlenecks and optimize your SAP systems to achieve maximum efficiency and ROI."}
                          {benefitArea === "innovationEnablement" && "Leverage our knowledge of the latest SAP technologies to drive innovation within your organization."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefitArea === "strategicGuidance" ? "SAP Roadmap Development" :
                              benefitArea === "implementationExcellence" ? "End-to-End Implementation Support" :
                                benefitArea === "performanceOptimization" ? "System Health Checks" :
                                  "Emerging Technologies Guidance",

                            benefitArea === "strategicGuidance" ? "Business Process Alignment" :
                              benefitArea === "implementationExcellence" ? "Customization and Configuration" :
                                benefitArea === "performanceOptimization" ? "Performance Tuning" :
                                  "Digital Transformation Strategies",

                            benefitArea === "strategicGuidance" ? "Risk Assessment and Mitigation" :
                              benefitArea === "implementationExcellence" ? "Data Migration and Integration" :
                                benefitArea === "performanceOptimization" ? "Landscape Optimization" :
                                  "Cloud Adoption Strategies",

                            "Best Practices Implementation",
                            "Knowledge Transfer and Training",
                            "Ongoing Support and Maintenance Guidance",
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
                  Why Choose Our SAP Consulting Services?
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
                    src={consultingData.imageSrc}
                    alt="SAP Consulting platform"
                    className="rounded-lg w-full object-contain h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to elevate your business with SAP?</h3>
                  <p className="text-gray-600 mb-4">
                    Our team of experienced SAP consultants is dedicated to providing you with the expertise and support you need to succeed.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our SAP Consulting Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a client-centric approach, focusing on understanding your unique needs and delivering tailored SAP consulting solutions.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Understand Your Business Needs",
                  description: "We begin by gaining a deep understanding of your business objectives, challenges, and existing IT landscape.",
                },
                {
                  step: "Define Clear Goals and Objectives",
                  description: "We work with you to establish specific, measurable, achievable, relevant, and time-bound (SMART) goals for your SAP initiatives.",
                },
                {
                  step: "Develop a Tailored Strategy",
                  description: "Based on your needs and goals, we develop a customized SAP strategy and roadmap that aligns with your business vision.",
                },
                {
                  step: "Provide Expert Guidance and Recommendations",
                  description: "Our experienced consultants provide expert advice and best practices to help you make informed decisions about your SAP solutions.",
                },
                {
                  step: "Support Implementation and Execution",
                  description: "We offer hands-on support and guidance throughout the implementation process, ensuring a smooth and successful deployment.",
                },
                {
                  step: "Optimize and Enhance Your SAP Systems",
                  description: "We help you optimize your existing SAP systems to improve performance, efficiency, and user experience.",
                },
                {
                  step: "Ensure Ongoing Success and Support",
                  description: "We provide continuous support and guidance to ensure your long-term success with your SAP solutions.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to Unlock Your SAP Potential with Expert Consulting?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our experienced SAP consultants to discuss your specific needs and discover how we can help you achieve your business goals.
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

export default SAPConsulting;