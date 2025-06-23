
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, ImagePlus } from "lucide-react";

const Gallery = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const galleryItems = [
  {
    title: "Manufacturing Dashboard",
    description: "Gain real-time visibility into production metrics, machine efficiency, and quality control to optimize manufacturing operations.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiMjcwMTFkZmMtMjBjOC00YzBjLWEzYTUtZjM1OTU5MDliOGNkIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
    imageUrl:"/power-bi-dashboards/Manufacturing-Dashboard.png",
  },
  {
    title: "Cricket Statistics",
    description: "Explore comprehensive statistics on players, teams, and matches with dynamic visuals for performance comparison and insights.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiNmUzZjEyMmYtODg2OC00NmY4LWI0NDEtNWE1YTM0NzRjODRjIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
    imageUrl: "/power-bi-dashboards/Cricket-Dashboard.png",
  },
  {
    title: "HR Attrition Dashboard",
    description: "Track attrition rates, employee satisfaction, and key HR metrics to identify retention challenges and improve workforce stability.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZjdkNTlkMGYtMDBiNy00NWI1LTliOTMtZjM0ZWIyMDc5OThmIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
    imageUrl: "/power-bi-dashboards/HR-Attrition-Dashboard.png",
  },
  {
    title: "Sales Performance Dashboard",
    description: "Analyze regional sales performance, revenue trends, and sales team productivity to support strategic decision-making.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiYTNlOGY1MzktOWZlYS00YmFiLWFmMGQtNDRjYTY3MWU1ZDM1IiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
    imageUrl: "/power-bi-dashboards/Sales-Performance-Dashboard.png",
  },
  {
    title: "Swiggy Analysis",
    description: "Monitor order volume, delivery efficiency, restaurant performance, and customer behavior trends for food delivery insights.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZWM4ZTgyMTEtMDZkZC00ZmFjLTlhMWItNjBmYThiYzllMGYzIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
    imageUrl: "/power-bi-dashboards/Swiggy-Dashboard.png",
  },
  {
    title: "Financial Dashboard",
    description: "Review key financial indicators such as revenue, expenses, profit margins, and cash flow for accurate financial planning and analysis.",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZmYzMDBhMTItNDRhZC00MmE1LWE1ODAtMjg1MTg3ZjNmODg5IiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
    imageUrl: "/power-bi-dashboards/Financial-Dashboard.png",
  },
];



  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
       

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-6xl font-bold text-repoz-soft-black mb-4">Power BI Dashboard Gallery</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
               A curated collection of dashboards highlighting our projects, team collaboration, and data expertise.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:shadow-medium flex flex-col"
                >
                  <Link
                    to={`/services/power-bi/powerbiviewer?src=${encodeURIComponent(item.embedUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-56 object-fill transition-transform hover:scale-105 rounded-t-xl"
                    />
                  </Link>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
              
        {/* Call to Action Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                Inspired by our work? Let's discuss your project.
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                If you see something you like or have a project in mind, don't hesitate to reach out.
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
          </div>
        </section>
      </main>

      <Footer />

      {/* Meeting Form Modal */}
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
    </div>
  );
};

export default Gallery;

