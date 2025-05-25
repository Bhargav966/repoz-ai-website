import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart3, Lightbulb, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const HealthcareAnalytics = () => {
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
            <div className="max-w-10xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Healthcare Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl  font-bold text-gray-900 leading-tight mb-6 "
              >
                Improve Patient Outcomes and Operational Efficiency with <span className="text-blue-600">Healthcare Analytics</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Leverage the power of healthcare data to enhance patient care, optimize hospital operations, predict disease patterns, and drive advancements in medical research.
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
                  Discuss Your Healthcare Analytics Needs
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Explore Healthcare Analytics Insights
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions - Healthcare Analytics */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Healthcare Analytics Solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover our suite of healthcare analytics solutions designed to transform data into actionable intelligence for better healthcare delivery.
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
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Enhancing Patient Care Through Data-Driven Insights</h3>
                  <p className="text-gray-600 mb-6">
                    Leverage advanced analytics to understand patient populations, predict health risks, personalize treatments, and improve overall patient outcomes.
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      "Predictive Analytics for Disease Management and Early Intervention",
                      "Personalized Treatment Plans Based on Patient Data",
                      "Analysis of Patient Outcomes and Treatment Effectiveness",
                      "Identification of High-Risk Patients for Proactive Care",
                      "Optimization of Patient Flow and Reduction of Wait Times",
                      "Insights into Patient Behavior and Adherence to Treatment",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    asChild
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                              hover:from-[#0056b3] hover:to-[#007BFF]
                              transition-all text-white font-medium
                              shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                              rounded-full px-6 py-3"
                  >
                    <Link  to="/Contact">
                      Learn More About Patient Care Analytics
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                  <div className="w-full h-64 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <Users className="h-20 w-20 text-repoz-blue opacity-70" />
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock Deeper Insights with Healthcare Analytics</h2>
              <p className="text-lg text-gray-600">
                Our healthcare analytics services provide the tools and expertise to transform your healthcare data into meaningful insights, leading to improved outcomes and efficiency.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Optimizing Hospital Operations</h3>
                <p className="text-gray-600 mb-6">
                  Improve resource allocation, reduce operational costs, and enhance the efficiency of hospital workflows through comprehensive analysis of patient flow, staffing levels, and resource utilization.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Advancing Medical Research and Development</h3>
                <p className="text-gray-600 mb-6">
                  Accelerate the pace of medical discoveries by leveraging analytics to process and interpret complex research data, identify trends, and gain valuable insights from clinical trials and studies.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Enhancing Public Health Initiatives</h3>
                <p className="text-gray-600 mb-6">
                  Utilize population health data to identify disease outbreaks, understand health trends within communities, and develop targeted interventions to improve public health outcomes and reduce healthcare disparities.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Improving Clinical Decision Support</h3>
                <p className="text-gray-600 mb-6">
                  Empower healthcare professionals with data-driven insights at the point of care, enabling more informed clinical decisions, reducing medical errors, and enhancing the quality of patient care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features and Benefits */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Features & Benefits of Healthcare Analytics</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the significant advantages of implementing our cutting-edge healthcare analytics solutions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Patient Outcomes</h3>
                <p className="text-gray-600">Leverage data insights to personalize care and enhance treatment effectiveness.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimized Resource Allocation</h3>
                <p className="text-gray-600">Make data-driven decisions to efficiently manage hospital resources and staffing.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Operational Efficiency</h3>
                <p className="text-gray-600">Streamline workflows and reduce administrative burdens through intelligent data analysis.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Better Disease Management</h3>
                <p className="text-gray-600">Identify trends and patterns in disease prevalence for more effective prevention and management.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Data-Driven Research Insights</h3>
                <p className="text-gray-600">Accelerate medical discoveries with powerful analytics tools for research data.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Regulatory Compliance</h3>
                <p className="text-gray-600">Ensure adherence to healthcare regulations with accurate and timely data reporting.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Strong Healthcare Analytics */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The Power of Effective Healthcare Analytics</h2>
              <p className="text-lg text-gray-600">
                Realize significant improvements in healthcare delivery and patient care by leveraging the full potential of your data.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Personalized Patient Care</h3>
                <p className="text-gray-600 mb-4">Tailor treatments and interventions based on individual patient data for optimal outcomes.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Predictive Modeling for Prevention</h3>
                <p className="text-gray-600 mb-4">Utilize predictive analytics to identify individuals at risk and implement preventive measures.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimized Clinical Workflows</h3>
                <p className="text-gray-600 mb-4">Analyze clinical processes to identify bottlenecks and improve the efficiency of healthcare delivery.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Decision Support</h3>
                <p className="text-gray-600 mb-4">Provide clinicians with timely and relevant data insights to support better diagnostic and treatment decisions.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Transform Healthcare with Actionable Data Insights</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our healthcare analytics experts to discover how we can help you unlock the full potential of your data and revolutionize patient care.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Explore Healthcare Analytics Solutions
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

export default HealthcareAnalytics;