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
      title: "Project Showcase 1",
      description: "A glimpse into one of our successful implementation projects.",
      imageUrl: "https://app.powerbi.com/view?r=eyJrIjoiYTczNDZkMDItZjRkYy00YzU0LWEyODktNmIyZTliNmVmZWFlIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
      link: "/gallery/project-1",  
    },
    {
      title: "Team Collaboration",
      description: "Our team working together to deliver exceptional results.",
      imageUrl: "https://app.powerbi.com/view?r=eyJrIjoiYTczNDZkMDItZjRkYy00YzU0LWEyODktNmIyZTliNmVmZWFlIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9",
      link: "/gallery/team-1",
    },
    {
      title: "Client Meeting",
      description: "Engaging with our clients to understand their needs.",
      imageUrl: "https://app.powerbi.com/reportEmbed?reportId=2f00e98d-8da6-4cc2-a60f-e0e5c74d2879&autoAuth=true&ctid=b0bb4b52-58d1-4d0d-b9fd-d852621e22dd",
      link: "/gallery/client-1",
    },
    {
      title: "Solution Design Session",
      description: "Brainstorming innovative solutions for our clients.",
      imageUrl: "https://app.powerbi.com/reportEmbed?reportId=2f00e98d-8da6-4cc2-a60f-e0e5c74d2879&autoAuth=true&ctid=b0bb4b52-58d1-4d0d-b9fd-d852621e22dd",
      link: "/gallery/design-1",
    },
    {
      title: "Technology Innovation",
      description: "Exploring the latest technologies to enhance our services.",
      imageUrl: "https://app.powerbi.com/reportEmbed?reportId=2f00e98d-8da6-4cc2-a60f-e0e5c74d2879&autoAuth=true&ctid=b0bb4b52-58d1-4d0d-b9fd-d852621e22dd",
      link: "/gallery/tech-1",
    },
    {
      title: "Successful Deployment",
      description: "Celebrating a successful project deployment.",
      imageUrl: "https://app.powerbi.com/reportEmbed?reportId=2f00e98d-8da6-4cc2-a60f-e0e5c74d2879&autoAuth=true&ctid=b0bb4b52-58d1-4d0d-b9fd-d852621e22dd",
      link: "/gallery/deploy-1",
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
                Our Gallery
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Explore our work and <span className="text-blue-600">Expertise</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Take a look at some of our recent projects, team moments, and insights into our work.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex justify-center"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                            hover:from-[#0056b3] hover:to-[#007BFF]
                            transition-all text-white font-medium
                            shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                            rounded-full px-6 py-3"
                >
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our visual showcase</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A collection of images and videos highlighting our projects, team, and expertise.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryItems.map((item, index) => (
                <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:shadow-medium"
                >                   
                      <div className="relative aspect-w-16 aspect-h-9">
                                  
                          <iframe
                            src={item.imageUrl}
                            title={item.title}  
                            width="1000px"
                            height="373.5px"
                            style={{ border: "none", borderRadius: "12px" ,paddingRight:"120%"}}
                            allowFullScreen
                          ></iframe>
                        
                      </div>
                      <a
                          href="/services/power-bi/powerbiviewer"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline mt-2 block text-center"
                      >                       
                          Open in New Window
                      </a>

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