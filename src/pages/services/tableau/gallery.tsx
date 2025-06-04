import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Tag, Layout, ChartBar } from "lucide-react";

// Placeholder data for the Tableau Gallery items
const galleryItems = [
  {
    title: "Sales Performance Dashboard",
    description: "An interactive dashboard showcasing key sales metrics and performance indicators.",
    image: "/images/tableau-gallery/sales-dashboard.png", // Replace with actual image path
    category: "Sales",
    tags: ["Performance", "KPIs", "Interactive"],
  },
  {
    title: "Customer Analytics Report",
    description: "A comprehensive report analyzing customer behavior and engagement.",
    image: "/images/tableau-gallery/customer-analytics.png", // Replace with actual image path
    category: "Customer",
    tags: ["Behavior", "Engagement", "Segmentation"],
  },
  {
    title: "Marketing Campaign Effectiveness",
    description: "Visualizing the impact and ROI of various marketing campaigns.",
    image: "/images/tableau-gallery/marketing-effectiveness.png", // Replace with actual image path
    category: "Marketing",
    tags: ["ROI", "Campaigns", "Effectiveness"],
  },
  {
    title: "Financial Overview Dashboard",
    description: "A high-level overview of the company's financial performance and key metrics.",
    image: "/images/tableau-gallery/financial-dashboard.png", // Replace with actual image path
    category: "Finance",
    tags: ["Financial", "KPIs", "Overview"],
  },
  {
    title: "Website Traffic Analysis",
    description: "Analyzing website traffic patterns and user engagement metrics.",
    image: "/images/tableau-gallery/website-traffic.png", // Replace with actual image path
    category: "Web Analytics",
    tags: ["Traffic", "Engagement", "Users"],
  },
  {
    title: "Project Management Dashboard",
    description: "Tracking the progress and status of various projects and tasks.",
    image: "/images/tableau-gallery/project-management.png", // Replace with actual image path
    category: "Project Management",
    tags: ["Tracking", "Status", "Tasks"],
  },
];

const TableauGallery = () => {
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
            <div className="max-w-7xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Tableau Gallery
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Explore inspiring <span className="text-blue-600">Tableau Visualizations</span> and dashboards
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Discover a collection of innovative and insightful Tableau dashboards created by our team. Get inspired and see what's possible with Tableau.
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
                  Request a Custom Dashboard Demo
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/services/tableau">
                    Learn More About Our Tableau Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Showcase Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Tableau Dashboard Gallery</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our showcase of Tableau dashboards across various industries and functionalities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative">
                    <img src={item.image} alt={item.title} className="w-full h-auto" />
                    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <Eye className="h-8 w-8 text-white cursor-pointer" /> {/* Implement a lightbox or detail view here */}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    <div className="flex items-center text-gray-500 text-xs">
                      <Tag className="h-4 w-4 mr-2" />
                      {item.tags.join(", ")}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits of Tableau Gallery (Optional) */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">Why explore our Tableau gallery?</h2>
              <p className="text-lg text-gray-600 mb-8">
                Browse our gallery can provide valuable insights and inspiration for your own data visualization projects. See real-world examples of how Tableau can transform your data into actionable intelligence.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="flex flex-col items-center">
                  <Layout className="h-8 w-8 text-repoz-blue mb-2" />
                  <h4 className="text-lg font-semibold text-repoz-soft-black mb-1">See Diverse Examples</h4>
                  <p className="text-gray-600 text-sm text-center">Explore dashboards across various industries and departments.</p>
                </div>
                <div className="flex flex-col items-center">
                  <Eye className="h-8 w-8 text-repoz-blue mb-2" />
                  <h4 className="text-lg font-semibold text-repoz-soft-black mb-1">Get Inspiration</h4>
                  <p className="text-gray-600 text-sm text-center">Discover new ways to visualize your data and uncover hidden trends.</p>
                </div>
                <div className="flex flex-col items-center">
                  <ChartBar className="h-8 w-8 text-repoz-blue mb-2" />
                  <h4 className="text-lg font-semibold text-repoz-soft-black mb-1">Understand Capabilities</h4>
                  <p className="text-gray-600 text-sm text-center">Witness the power and interactivity of Tableau in action.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Inspired by our gallery? Let's create something amazing together.</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our expert Tableau team to discuss your specific data visualization needs and bring your insights to life.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                Discuss Your Tableau Project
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

export default TableauGallery;