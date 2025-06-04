import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Cloud, Server, ArrowRightLeft, Zap, ShieldCheck, Scale } from "lucide-react";

const TableauCloudMigration = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const benefits = [
    "Enhanced Scalability and Flexibility",
    "Reduced Infrastructure Costs",
    "Automatic Updates and Maintenance",
    "Improved Collaboration and Accessibility",
    "Robust Security and Compliance",
    "Access to the latest Tableau features",
  ];

  const migrationSteps = [
    {
      step: "Assessment & Planning",
      description: "Evaluate your current Tableau Server environment and develop a tailored migration plan.",
    },
    {
      step: "Environment Setup",
      description: "Provision and configure your Tableau Cloud environment.",
    },
    {
      step: "Content Migration",
      description: "Migrate your workbooks, data sources, users, and permissions to Tableau Cloud.",
    },
    {
      step: "Testing & Validation",
      description: "Thoroughly test the migrated environment to ensure data integrity and functionality.",
    },
    {
      step: "Deployment & Go-Live",
      description: "Transition your users to the new Tableau Cloud environment.",
    },
    {
      step: "Post-Migration Support",
      description: "Provide ongoing support and optimization for your Tableau Cloud instance.",
    },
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
                Tableau Cloud Migration
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Seamlessly migrate your <span className="text-blue-600">Tableau Server</span> to the cloud
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Unlock the benefits of scalability, flexibility, and reduced maintenance by migrating your Tableau Server to Tableau Cloud.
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
                  Plan Your Cloud Migration
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/services/tableau">
                    Explore All Tableau Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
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
                  Advantages of migrating to Tableau cloud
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
                <div className="mb-[80px] flex justify-center">
                  <Cloud className="h-24 w-24 text-repoz-blue opacity-70" />
                  <ArrowRightLeft className="h-16 w-16 text-gray-400 absolute top-40 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  <Server className="h-24 w-24 text-gray-400 opacity-70" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to move to the cloud?</h3>
                  <p className="text-gray-600 mb-4">
                    Our expert team ensures a smooth and efficient migration process.
                  </p>
                  <Button
                    onClick={() => setIsMeetingFormOpen(true)}
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                                     hover:from-[#0056b3] hover:to-[#007BFF]
                                     transition-all text-white font-medium
                                     shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                                     rounded-full px-6 py-3"
                  >
                    Request a Migration Assessment
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Migration Process Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our proven migration process</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured approach to ensure a successful Tableau Server to Cloud migration.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              {migrationSteps.map((step, index) => (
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
                    {index < migrationSteps.length - 1 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-repoz-blue bg-opacity-30 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="glass-card rounded-xl p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">{step.step}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Why partner with us for your migration?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Leverage our expertise and proven methodology for a hassle-free Tableau Cloud migration.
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
                <Zap className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Accelerated Migration</h3>
                <p className="text-gray-600">Minimize downtime and quickly realize the benefits of Tableau Cloud.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <ShieldCheck className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Data Security & Compliance</h3>
                <p className="text-gray-600">Ensure your data is secure and compliant throughout the migration process.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
              >
                <Scale className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">Scalable Solutions</h3>
                <p className="text-gray-600">Design a Tableau Cloud environment that scales with your growing needs.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to migrate to Tableau cloud?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our Tableau experts to discuss your migration requirements and get started today.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Schedule Your Migration Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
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

export default TableauCloudMigration;