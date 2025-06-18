import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart3, Lightbulb } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const FinanceAnalytics = () => {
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
                Finance Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 "
              >
                Transform your financial data into strategic insights with <span className="text-blue-600">Finance Analytics</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Harness the power of your financial data to gain deeper insights into profitability, cash flow, expenditures, risk, and more. Drive better decision-making and achieve your financial goals.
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
                  <Link to="/contact">Discuss Your Analytics Needs</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Explore Finance Analytics Insights
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions - Finance Analytics */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Finance analytics solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our range of finance analytics solutions designed to address your specific business challenges.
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
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black ">Comprehensive Financial performance analysis</h3>
                  <p className="text-gray-600 mb-6">
                    Gain a holistic understanding of your financial health through in-depth analysis of key performance indicators, profitability metrics, and operational efficiency.
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      "KPI Tracking (e.g., Revenue Growth, Profit Margin, Customer Acquisition Cost)",
                      "Profitability Analysis (by Product, Service, Customer Segment)",
                      "Operational Efficiency Metrics (e.g., Inventory Turnover, Accounts Receivable Turnover)",
                      "Variance Analysis (Budget vs. Actual, Forecast vs. Actual)",
                      "Financial Statement Analysis (Balance Sheet, Income Statement, Cash Flow Statement)",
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
                    <img src="https://www.financialexecutives.org/FEI/media/FEI/GettyImages-1165055244.jpg?ext=.jpg" alt="Finance Analytics" className="w-full h-64 object cover transition transform-transition hover:scale-105" />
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock deeper insights with Finance analytics</h2>
              <p className="text-lg text-gray-600">
                Our finance analytics services empower your organization to move beyond basic reporting and gain a profound understanding of your financial data. We help you identify key trends, predict future performance, and mitigate potential risks.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Advanced Financial Forecasting</h3>
                <p className="text-gray-600 mb-6">
                  Develop accurate financial forecasts for revenue, expenses, and cash flow using various methodologies and statistical models. Plan strategically for the future and make proactive adjustments based on predicted trends.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Comprehensive Risk Management Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Identify, assess, and monitor financial risks, including credit risk, market risk, and operational risk. Utilize data-driven insights to develop effective risk mitigation strategies and protect your organization's financial stability.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Streamlined Financial Reporting</h3>
                <p className="text-gray-600 mb-6">
                  Automate and streamline your financial reporting processes, ensuring timely and accurate delivery of key financial statements and performance reports to stakeholders. Improve efficiency and reduce the risk of errors.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Actionable Insights for Decision Making</h3>
                <p className="text-gray-600 mb-6">
                  Transform raw financial data into clear, actionable insights that empower informed decision-making across all levels of your organization. Drive better financial outcomes and achieve your strategic objectives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features and Benefits */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features & benefits of Finance analytics</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover the core advantages of leveraging robust finance analytics capabilities.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Financial Visibility</h3>
                <p className="text-gray-600">Gain a clear and comprehensive view of your organization's financial performance across all key areas.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Forecasting Accuracy</h3>
                <p className="text-gray-600">Develop more reliable and data-driven financial projections for better planning.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Proactive Risk Management</h3>
                <p className="text-gray-600">Identify and mitigate potential financial risks before they impact your organization.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Data-Driven Decision Making</h3>
                <p className="text-gray-600">Make strategic financial decisions based on concrete data insights rather than intuition alone.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Increased Efficiency</h3>
                <p className="text-gray-600">Automate reporting processes and free up your finance team to focus on strategic analysis.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Compliance</h3>
                <p className="text-gray-600">Ensure accurate and timely reporting to meet regulatory requirements and stakeholder expectations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Strong Finance Analytics */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The power of effective Finance analytics</h2>
              <p className="text-lg text-gray-600">
                Unlock significant advantages for your organization by implementing a robust finance analytics strategy.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimize Resource Allocation</h3>
                <p className="text-gray-600 mb-4">Gain insights into where your financial resources are most effective and identify areas for optimization and cost reduction.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Identify Growth Opportunities</h3>
                <p className="text-gray-600 mb-4">Analyze financial trends and customer data to uncover new avenues for revenue growth and market expansion.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhance Stakeholder Confidence</h3>
                <p className="text-gray-600 mb-4">Provide transparent and data-backed financial reports to build trust and confidence among investors, lenders, and other stakeholders.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improve Budgeting and Planning</h3>
                <p className="text-gray-600 mb-4">Develop more accurate and realistic budgets and financial plans based on historical data and predictive analytics.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Unlock the potential of your financial data with Finance analytics</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our experts to learn how our comprehensive finance analytics services can transform your financial insights and drive better business outcomes.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Explore Finance Analytics Solutions</Link>
                <Link to='/contact'><ArrowRight className="ml-2 h-5 w-5" /></Link>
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

export default FinanceAnalytics;