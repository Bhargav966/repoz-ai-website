import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Tag, Layout, ChartBar } from "lucide-react";


const galleryItems = [
  {
    title: "Cricket Statistics",
    description: "An interactive dashboard delivering match outcomes, player statistics, and team comparisons for data-driven sports analysis.",
    embedUrl: "https://public.tableau.com/views/CRICKET_DASHBOARD_17504395512880/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    imageUrl:"/tableau-dashboards/Cricket-Dashboard.png",
    category: "Sports Analytics",
  },
  {
    title: "Covid-19 Dashboard",
    description: "A data-rich view of COVID-19 trends, case statistics, vaccination data, and state-wise spread across India.",
    embedUrl: "https://public.tableau.com/views/COVID19DashboardINDIA_17504392784840/Dashboard12?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link", 
    imageUrl:"/tableau-dashboards/Covid-19-Dashboard.png",
    category: "Healthcare",
  },
  {
    title: "Crime Report",
    description: "Visualizes crime patterns, categories, and geographic distribution to support law enforcement and policy planning.",
    embedUrl: "https://public.tableau.com/views/CrimeReport_17504392064620/CrimeReport?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    imageUrl:"/tableau-dashboards/Crime-Dashboard.png",
    category: "Public Safety",
  },
  {
    title: "Corporate Dashboard",
    description: "Provides a high-level summary of corporate KPIs including revenue, sales trends, and regional performance metrics.",
    embedUrl: "https://public.tableau.com/views/SuperstoreSalesDashboard_17504394989360/SuperStore?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    imageUrl:"/tableau-dashboards/Corporate-Dashboard.png", 
    category: "Finance",
  },
  {
    title: "Inventory Control",
    description: "Tracks stock levels, reorder thresholds, and supply-demand metrics to enhance inventory decision-making and efficiency.",
    embedUrl: "https://public.tableau.com/views/Inventorydashboard_17504389304740/Dashboard2?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    imageUrl:"/tableau-dashboards/Inventory-Dashboard.png", 
    category: "Supply Chain",
  },
  {
    title: "Insurance Dashboard",
    description: "Monitors policy distribution, claim ratios, and customer demographics to optimize insurance service strategies.",
    embedUrl: "https://public.tableau.com/views/SampleInsuranceDashboard_17504394365160/Insurance?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link", 
    imageUrl:"/tableau-dashboards/Insurance-Dashboard.png",
    category: "Insurance",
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

        

        {/* Gallery Showcase Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-6xl font-bold text-repoz-soft-black mb-4">Tableau Dashboard Gallery</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our showcase of Tableau dashboards across various industries and functionalities.
              </p>
            </div>
            <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 shadow-lg "
                >
                  <div className="relative aspect-video ">
                      <Link to={`/services/tableau/tableauviewer?src=${encodeURIComponent(item.embedUrl)}`} target="_blank" rel="noopener noreferrer">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-fill transition-transform hover:scale-105 rounded-t-xl"
                        />
                      </Link>
                      
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">Why explore our Tableau Gallery?</h2>
              <p className="text-lg text-gray-600 mb-8">
                Browsing our gallery can provide valuable insights and inspiration for your own data visualization projects. See real-world examples of how Tableau can transform your data into actionable intelligence.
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
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Discuss Your Tableau Project</Link>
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

export default TableauGallery;