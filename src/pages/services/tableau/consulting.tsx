import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Users, Puzzle, ChartBar, Settings, UserPlus,Zap,CheckCircle2 } from "lucide-react";

const TableauConsulting = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const consultingServices = [
    {
      title: "Tableau Implementation & Setup",
      description: "Expert guidance in deploying and configuring Tableau to meet your specific business needs.",
      icon: Settings,
    },
    {
      title: "Custom Dashboard Development",
      description: "Creation of interactive and insightful dashboards tailored to your key metrics and KPIs.",
      icon: ChartBar,
    },
    {
      title: "Data Integration & Preparation",
      description: "Connecting and preparing your diverse data sources for seamless analysis in Tableau.",
      icon: Puzzle,
    },
    {
      title: "Tableau Training & Enablement",
      description: "Empowering your team with the skills to effectively use Tableau through customized training programs.",
      icon: UserPlus,
    },
    {
      title: "Performance Optimization",
      description: "Fine-tuning your existing Tableau workbooks and data sources for optimal speed and efficiency.",
      icon: Zap,
    },
    {
      title: "Strategic Tableau Consulting",
      description: "Providing expert advice and strategic direction to maximize your Tableau investment.",
      icon: Lightbulb,
    },
  ];

  const benefits = [
    "Gain deeper insights from your data",
    "Improve data-driven decision making",
    "Optimize your Tableau environment",
    "Empower your team with Tableau skills",
    "Save time and resources on implementation",
    "Get tailored solutions for your unique challenges",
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
                Tableau Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock the full potential of <span className="text-blue-600">Tableau</span> with expert Consulting
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced Tableau consultants provide strategic guidance and hands-on support to help you achieve your data analytics goals.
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
                  <Link  to="/services/tableau">
                    Explore Our Tableau Service Offerings
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Consulting Services Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our comprehensive Tableau Consulting services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a wide range of Tableau consulting services tailored to meet your specific needs and challenges.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {consultingServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
                >
                  <service.icon className="h-6 w-6 text-repoz-blue mb-4" />
                  <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-repoz-off-white">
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
                  Why choose our Tableau Consulting services?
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
                <div className="mb-6 flex justify-center">
                  <img src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=60" className="transform transition-transform hover:scale-105 rounded-lg"/>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to elevate your data insights?</h3>
                  <p className="text-gray-600 mb-4">
                    Our team of certified Tableau experts is here to help you succeed.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Discuss Your Consulting Needs</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Why partner with us for Tableau Consulting?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Benefit from our deep expertise, proven methodologies, and client-focused approach to Tableau consulting.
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
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Experienced Tableau Experts</h3>
                <p className="text-gray-600">Our consultants have years of experience working with Tableau across various industries.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <Puzzle className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Tailored Solutions</h3>
                <p className="text-gray-600">We understand that every business is unique and provide customized solutions.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <ChartBar className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Focus on Measurable Results</h3>
                <p className="text-gray-600">We are committed to delivering consulting services that drive tangible business outcomes.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to transform your data with expert guidance?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our Tableau consulting team today to discuss your specific requirements and discover how we can help.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Get Started with Tableau Consulting</Link>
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

export default TableauConsulting;