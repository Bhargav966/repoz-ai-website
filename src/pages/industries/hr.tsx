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

const HumanResourceAnalytics = () => {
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
            <div className="max-w-8xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Human Resource Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 "
              >
                Empower Your Workforce with <span className="text-blue-600">HR Analytics</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Transform your HR data into actionable insights to optimize talent acquisition, improve employee engagement, enhance performance management, and drive organizational success.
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
                  Discuss Your HR Analytics Needs
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Explore HR Analytics Insights
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions - Human Resource Analytics */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our HR Analytics Solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our comprehensive suite of HR analytics solutions designed to empower your human resource strategies and decisions.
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
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black capitalize">Talent Acquisition and Recruitment Analytics</h3>
                  <p className="text-gray-600 mb-6">
                    Optimize your hiring process by analyzing recruitment data to identify top talent, reduce time-to-hire, and improve the quality of your hires.
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      "Sourcing Channel Effectiveness",
                      "Candidate Pipeline Analysis",
                      "Time-to-Hire Optimization",
                      "Cost-per-Hire Reduction",
                      "Predictive Analytics for Candidate Success",
                      "Diversity and Inclusion Metrics",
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock Deeper Insights with HR Analytics</h2>
              <p className="text-lg text-gray-600">
                Our HR analytics services provide the capabilities you need to understand your workforce from every angle, enabling smarter decisions and improved employee outcomes.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Employee Engagement and Retention Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Measure and analyze employee engagement levels, identify key drivers of satisfaction, and predict potential turnover to implement effective retention strategies.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Performance Management Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Gain insights into employee performance, identify high-potential individuals, and optimize performance review processes to foster growth and development within your organization.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Compensation and Benefits Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Analyze compensation and benefits data to ensure fairness and competitiveness, optimize your reward strategies, and attract and retain top talent.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Workforce Planning and Forecasting</h3>
                <p className="text-gray-600 mb-6">
                  Anticipate future workforce needs, identify skill gaps, and develop strategic plans to ensure you have the right people with the right skills at the right time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features and Benefits */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Features & Benefits of HR Analytics</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the powerful features and advantages our HR analytics solutions offer to empower your workforce management.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Hiring Processes</h3>
                <p className="text-gray-600">Optimize your recruitment strategies to attract and secure top talent efficiently.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Increased Employee Engagement</h3>
                <p className="text-gray-600">Understand what drives employee satisfaction and implement strategies to boost engagement.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Reduced Employee Turnover</h3>
                <p className="text-gray-600">Identify factors contributing to attrition and develop targeted retention initiatives.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Performance Management</h3>
                <p className="text-gray-600">Gain deeper insights into employee performance to facilitate growth and development.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Data-Driven HR Decisions</h3>
                <p className="text-gray-600">Make informed decisions based on reliable data and predictive analytics.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimized Workforce Planning</h3>
                <p className="text-gray-600">Strategically plan your workforce needs to align with your business objectives.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Strong Human Resource Analytics */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The Power of Effective HR Analytics</h2>
              <p className="text-lg text-gray-600">
                Unlock significant advantages for your human resources department and overall organization by harnessing the power of data-driven insights.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Attract and Retain Top Talent</h3>
                <p className="text-gray-600 mb-4">Optimize your talent strategies to attract high-quality candidates and keep your best employees engaged.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Boost Employee Morale and Productivity</h3>
                <p className="text-gray-600 mb-4">Create a more positive and productive work environment by understanding and addressing employee needs.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Reduce Recruitment and Onboarding Costs</h3>
                <p className="text-gray-600 mb-4">Improve the efficiency of your hiring processes and minimize the expenses associated with employee turnover.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Drive Strategic Workforce Planning</h3>
                <p className="text-gray-600 mb-4">Align your workforce strategy with your overall business goals to ensure long-term success.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Transform Your HR Practices with Powerful Analytics</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our HR analytics experts today to learn how we can help you leverage your people data for strategic advantage.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Explore HR Analytics Solutions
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

export default HumanResourceAnalytics;