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
                Improve patient outcomes and operational efficiency with <span className="text-blue-600">Healthcare Analytics</span>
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
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                            hover:from-[#0056b3] hover:to-[#007BFF]
                            transition-all text-white font-medium
                            shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                            rounded-full px-6 py-3"
                >
                  <Link to="/contact">Discuss Your Healthcare Analytics Needs</Link>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Healthcare analytics solutions</h2>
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
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Enhancing patient care through data-driven insights</h3>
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
                    <img src="data:image/jpeg;base64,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" alt="HealthCare Analytics" className="w-full h-64 object-fill transition transform-transition hover:scale-105" />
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock deeper insights with Healthcare analytics</h2>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features & benefits of Healthcare analytics</h2>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The power of effective Healthcare analytics</h2>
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
              <h2 className="text-3xl font-bold mb-6">Transform Healthcare with actionable data insights</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our healthcare analytics experts to discover how we can help you unlock the full potential of your data and revolutionize patient care.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Explore Healthcare Analytics Solutions</Link>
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

export default HealthcareAnalytics;