import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronLeft, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Consultings = () => {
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
      { title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Lightbulb },
      { title: "Implementation", href: "/services/snowflake/implementation", icon: Lightbulb },
      { title: "Optimization", href: "/services/snowflake/optimization", icon: Lightbulb },
      { title: "Consulting", href: "/services/snowflake/consulting", icon: Lightbulb },
      // You might include other relevant children here if needed for navigation
    ],
  };

  const benefits = [
    "Gain expert insights and strategic guidance for your Snowflake initiatives.",
    "Develop a clear roadmap aligned with your business objectives.",
    "Address complex data challenges and optimize your Snowflake architecture.",
    "Leverage best practices and industry knowledge for successful outcomes.",
    "Accelerate your time-to-value with informed decision-making.",
    "Empower your team with knowledge transfer and tailored recommendations.",
  ];

  // Directly define the description for Consulting
  const consultingDescription = "Our Snowflake consulting services provide you with the expertise and strategic guidance needed to maximize the value of your cloud data platform.";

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
                Snowflake Consulting
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Expert Snowflake <span className="text-blue-600">Consulting Services</span> to drive your data success
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced Snowflake consultants provide strategic advice and actionable insights to help you achieve your data goals and maximize your investment in the Snowflake platform.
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
                    Contact Us for Consulting Solutions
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Consulting Service</h2>
              <p className="text-lg text-gray-600">
                {consultingDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key benefits of Snowflake</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how Snowflake's innovative architecture can revolutionize your data strategy and analytics capabilities.
              </p>
            </div>

            <Tabs defaultValue="strategy" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="strategy" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Strategic Planning</TabsTrigger>
                <TabsTrigger value="architecture" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Solution Architecture</TabsTrigger>
                <TabsTrigger value="governance" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Data Governance</TabsTrigger>
                <TabsTrigger value="migration" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Migration Strategy</TabsTrigger>
              </TabsList>

              {["strategy", "architecture", "governance", "migration"].map((consultingArea) => (
                <TabsContent key={consultingArea} value={consultingArea}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Our approach to {consultingArea.charAt(0).toUpperCase() + consultingArea.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {consultingArea === "strategy" && "We work with your business and technical teams to define clear objectives and develop a comprehensive Snowflake strategy."}
                          {consultingArea === "architecture" && "Our consultants design a robust and scalable Snowflake solution architecture tailored to your specific data needs and infrastructure."}
                          {consultingArea === "governance" && "We help you establish effective data governance policies and procedures within your Snowflake environment to ensure data quality and security."}
                          {consultingArea === "migration" && "We provide expert guidance on planning and executing your data migration to Snowflake, minimizing risks and downtime."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            consultingArea === "strategy" ? "Business Goal Alignment" :
                              consultingArea === "architecture" ? "Scalable Design Principles" :
                                consultingArea === "governance" ? "Data Quality Frameworks" :
                                  "Migration Planning & Execution",

                            consultingArea === "strategy" ? "Roadmap Development" :
                              consultingArea === "architecture" ? "Performance Optimization" :
                                consultingArea === "governance" ? "Security Best Practices" :
                                  "Hybrid Cloud Considerations",

                            consultingArea === "strategy" ? "Data Monetization Strategies" :
                              consultingArea === "architecture" ? "Cost-Effective Solutions" :
                                consultingArea === "governance" ? "Compliance Requirements" :
                                  "Data Integration Strategies",

                            "Best Practice Recommendations",
                            "Risk Assessment and Mitigation",
                            "Knowledge Transfer Sessions",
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
                  Why choose our Snowflake Consulting services?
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
                    src="https://getondata.com/wp-content/uploads/2024/07/Achieving-Scalability-and-Efficiency-in-Healthcare-through-AWS-and-Snowflake-Integration.webp"
                    alt="Snowflake platform"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Need expert guidance on your Snowflake journey?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced Snowflake consultants are ready to provide the strategic insights and support you need to achieve your data and analytics objectives.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Snowflake Consulting Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a collaborative and results-oriented approach to provide you with the best possible Snowflake consulting experience.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Assessment",
                  description: "We start by understanding your current data landscape, business requirements, and specific challenges related to Snowflake.",
                },
                {
                  step: "Strategic Planning & Roadmap",
                  description: "Based on our assessment, we help you develop a clear strategic plan and a detailed roadmap for your Snowflake initiatives.",
                },
                {
                  step: "Expert Guidance & Recommendations",
                  description: "Our consultants provide expert advice and tailored recommendations on various aspects of Snowflake, including architecture, implementation, optimization, and governance.",
                },
                {
                  step: "Solution Design & Prototyping",
                  description: "We assist in designing efficient and scalable Snowflake solutions and can help with prototyping key functionalities.",
                },
                {
                  step: "Implementation Support & Oversight",
                  description: "We offer support and oversight during the implementation phase to ensure adherence to best practices and successful execution.",
                },
                {
                  step: "Knowledge Transfer & Empowerment",
                  description: "We focus on empowering your team through knowledge transfer sessions and documentation to enable self-sufficiency.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to leverage expert Snowflake Consulting?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Our team of experienced Snowflake consultants is here to provide the guidance and support you need to achieve your data and analytics goals.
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

export default Consultings;