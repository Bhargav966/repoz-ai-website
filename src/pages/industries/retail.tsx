import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart3, Lightbulb, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const RetailAnalytics = () => {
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
                Retail Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 "
              >
                Drive sales and optimize operations with <span className="text-blue-600">Retail Analytics</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Transform your retail data into actionable insights to understand customer behavior, optimize inventory, improve marketing effectiveness, and boost overall profitability.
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
                  <Link to="/contact">Discuss Your Retail Analytics Needs</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Explore Retail Analytics Insights
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions - Retail Analytics */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Retail analytics solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our comprehensive suite of retail analytics solutions designed to address the unique challenges of the retail industry.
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
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black ">Comprehensive customer behavior analysis</h3>
                  <p className="text-gray-600 mb-6">
                    Gain deep insights into your customers' purchasing patterns, preferences, and behaviors to personalize their experience and drive loyalty.
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      "Customer Segmentation and Profiling",
                      "Purchase History and Trend Analysis",
                      "Website and In-Store Behavior Tracking",
                      "Customer Lifetime Value Prediction",
                      "Basket Analysis and Product Recommendations",
                      "Sentiment Analysis of Customer Feedback",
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
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTAAtbwqpiB9hb8xM3Ei0VN6Sp_lwyMeuDsw&s" alt="Retail Analytics" className="w-full h-64 object-cover transition transform-transition hover:scale-105" />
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock deeper insights with Retail analytics</h2>
              <p className="text-lg text-gray-600">
                Our retail analytics services provide the capabilities you need to understand your business from every angle, enabling smarter decisions and improved performance.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Advanced Sales Forecasting and Trend Analysis</h3>
                <p className="text-gray-600 mb-6">
                  Accurately predict future sales trends, optimize staffing levels, and make informed inventory purchasing decisions based on historical data and predictive models.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Optimized Inventory Management</h3>
                <p className="text-gray-600 mb-6">
                  Minimize stockouts and overstocking by leveraging analytics to forecast demand, optimize warehouse operations, and improve supply chain efficiency.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Effective Marketing Campaign Analysis</h3>
                <p className="text-gray-600 mb-6">
                  Measure the performance of your marketing campaigns across different channels, understand customer engagement, and optimize your strategies for maximum ROI.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Dynamic Pricing and Promotion Optimization</h3>
                <p className="text-gray-600 mb-6">
                  Implement dynamic pricing strategies based on real-time demand and competitor analysis. Optimize promotions to drive sales and maximize profit margins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features and Benefits */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features & benefits of Retail analytics</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the powerful features and advantages our retail analytics solutions offer to help your business thrive.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Customer Understanding</h3>
                <p className="text-gray-600">Gain a 360-degree view of your customers to personalize their shopping experience.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimized Inventory Levels</h3>
                <p className="text-gray-600">Reduce carrying costs and prevent stockouts with accurate demand forecasting.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Marketing ROI</h3>
                <p className="text-gray-600">Target the right customers with the right message at the right time.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Data-Driven Pricing Strategies</h3>
                <p className="text-gray-600">Maximize profitability with dynamic and competitive pricing models.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Streamlined Operations</h3>
                <p className="text-gray-600">Optimize supply chain and store operations for increased efficiency.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Increased Sales and Profitability</h3>
                <p className="text-gray-600">Drive revenue growth and improve your bottom line with data-backed decisions.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Strong Retail Analytics */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The power of effective Retail analytics</h2>
              <p className="text-lg text-gray-600">
                Unlock significant advantages for your retail business by harnessing the power of data-driven insights.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Gain a Competitive Edge</h3>
                <p className="text-gray-600 mb-4">Make faster and more informed decisions than your competitors by leveraging real-time data.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improve Customer Satisfaction</h3>
                <p className="text-gray-600 mb-4">Personalize customer interactions and anticipate their needs for a superior shopping experience.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Reduce Operational Costs</h3>
                <p className="text-gray-600 mb-4">Optimize resource allocation, minimize waste, and improve overall operational efficiency.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Identify New Opportunities</h3>
                <p className="text-gray-600 mb-4">Uncover emerging trends and identify untapped market segments for business growth.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Transform your Retail business with powerful analytics</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our retail analytics experts today to learn how we can help you turn your data into profit-driving insights.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Explore Retail Analytics Solutions</Link>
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

export default RetailAnalytics;