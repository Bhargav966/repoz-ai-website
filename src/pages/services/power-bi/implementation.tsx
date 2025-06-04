import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Settings, Layers, Rocket, Terminal, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Implementation = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Requirements Analysis",
      description: "In-depth analysis of your business needs and technical requirements to define the scope of the implementation.",
      icon: <Lightbulb className="h-6 w-6 text-repoz-blue" />,
      link: "/services/implementation/requirements",
    },
    {
      title: "Solution Design",
      description: "Crafting a tailored solution architecture that aligns with your objectives and ensures successful implementation.",
      icon: <Layers className="h-6 w-6 text-repoz-blue" />,
      link: "/services/implementation/design",
    },
    {
      title: "Configuration and Setup",
      description: "Expert configuration and setup of the chosen technology or platform to meet your specific needs.",
      icon: <Settings className="h-6 w-6 text-repoz-blue" />,
      link: "/services/implementation/configuration",
    },
    {
      title: "Development and Integration",
      description: "Custom development and seamless integration with your existing systems and applications.",
      icon: <Terminal className="h-6 w-6 text-repoz-blue" />,
      link: "/services/implementation/development",
    },
    {
      title: "Testing and Quality Assurance",
      description: "Rigorous testing and quality assurance processes to ensure a stable and high-performing implementation.",
      icon: <CheckCircle2 className="h-6 w-6 text-repoz-blue" />,
      link: "/services/implementation/testing",
    },
    {
      title: "Deployment and Go-Live",
      description: "Smooth and efficient deployment of the solution to your environment with minimal disruption.",
      icon: <Rocket className="h-6 w-6 text-repoz-blue" />,
      link: "/services/implementation/deployment",
    },
  ];

  const benefits = [
    "Streamlined and efficient implementation process.",
    "Reduced risk and faster time-to-value.",
    "Expert guidance and best practices.",
    "Seamless integration with existing systems.",
    "Customized solutions to meet your unique needs.",
    "Ongoing support and optimization.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-6xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Implementation Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Expert implementation <span className="text-blue-600">Services</span> to drive your success
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced implementation team ensures a seamless and effective deployment of your chosen technology or solution, maximizing your return on investment.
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
                  <Link  to="/services/power-bi/gallery">
                    View Power BI Gallery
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our implementation service offerings</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We provide a comprehensive range of implementation services to guide you through every stage of the process.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Benefits of choosing our implementation services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover the advantages of partnering with us for your critical implementation projects.
              </p>
            </div>

            <Tabs defaultValue="expertise" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="expertise" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Expertise & Experience</TabsTrigger>
                <TabsTrigger value="customization" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Tailored Solutions</TabsTrigger>
                <TabsTrigger value="efficiency" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Efficient Process</TabsTrigger>
                <TabsTrigger value="support" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Ongoing Support</TabsTrigger>
              </TabsList>

              {["expertise", "customization", "efficiency", "support"].map((benefit) => (
                <TabsContent key={benefit} value={benefit}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black ">Benefit from our {benefit.charAt(0).toUpperCase() + benefit.slice(1)}</h3>
                        <p className="text-gray-600 mb-6">
                          {benefit === "expertise" && "Our team brings years of experience and deep technical knowledge to ensure successful implementations."}
                          {benefit === "customization" && "We understand that every business is unique, and we tailor our implementation approach to your specific requirements."}
                          {benefit === "efficiency" && "We follow proven methodologies and best practices to deliver your implementation project on time and within budget."}
                          {benefit === "support" && "Our commitment extends beyond deployment, providing ongoing support and maintenance to ensure your continued success."}
                        </p>

                        <div className="space-y-3 mb-6">
                          {[
                            benefit === "expertise" ? "Certified Professionals" :
                              benefit === "customization" ? "Solutions Built for Your Needs" :
                                benefit === "efficiency" ? "Agile Implementation" :
                                  "Dedicated Support Team",

                            benefit === "expertise" ? "Proven Track Record" :
                              benefit === "customization" ? "Scalable and Flexible Solutions" :
                                benefit === "efficiency" ? "Minimized Downtime" :
                                  "Proactive Monitoring",

                            benefit === "expertise" ? "Continuous Learning" :
                              benefit === "customization" ? "Integration Experts" :
                                benefit === "efficiency" ? "Transparent Communication" :
                                  "Regular Updates and Maintenance",

                            "Focus on Results",
                            "Client-Centric Approach",
                            "Long-Term Partnership",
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
                  Why choose our implementation services?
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
                    src="https://images.unsplash.com/photo-1550005863-598a1ff5860a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Implementation process"
                    className="rounded-lg w-full object-cover h-64"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to implement your next big project?</h3>
                  <p className="text-gray-600 mb-4">
                    Our dedicated implementation team is here to guide you through every step of the process, ensuring a successful outcome.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our implementation methodology</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a proven methodology to ensure successful and efficient implementation projects.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Initiation & Planning",
                  description: "Defining project goals, scope, timelines, and resource allocation.",
                },
                {
                  step: "Analysis & Design",
                  description: "Gathering detailed requirements and designing the optimal solution architecture.",
                },
                {
                  step: "Build & Configuration",
                  description: "Developing and configuring the solution according to the design specifications.",
                },
                {
                  step: "Testing & Validation",
                  description: "Conducting thorough testing to ensure the solution meets all requirements and performs as expected.",
                },
                {
                  step: "Deployment & Training",
                  description: "Deploying the solution to the production environment and providing comprehensive user training.",
                },
                {
                  step: "Monitoring & Support",
                  description: "Ongoing monitoring, maintenance, and support to ensure the continued success of the implementation.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to implement your vision?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our implementation experts to discuss your project requirements and let us help you bring your vision to life.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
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

export default Implementation;