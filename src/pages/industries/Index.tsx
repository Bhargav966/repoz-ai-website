import { useState } from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { ChevronRight, BarChart3, Users, ShoppingCart, Factory, Database, Brain, BadgeCheck, Code, PieChart, BrainCircuit, Bot, Building, ArrowUpRight, Cloud, LineChart, Briefcase, LayoutDashboard, Table2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Industries = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const industriesData = [
    {
      title: "Finance",
      href: "/industries/finance",
      icon: Briefcase,
      description:"Analytics is revolutionizing the finance sector by enabling data-driven decision-making and optimizing financial processes. By leveraging advanced analytical techniques, finance professionals can forecast trends, assess risks, and make strategic investment decisions with greater accuracy.",
      imageSrc:"https://media.istockphoto.com/id/1488294044/photo/businessman-works-on-laptop-showing-business-analytics-dashboard-with-charts-metrics-and-kpi.jpg?s=612x612&w=0&k=20&c=AcxzQAe1LY4lGp0C6EQ6reI7ZkFC2ftS09yw_3BVkpk="
    },
    {
      title: "Healthcare",
      href: "/industries/healthcare",
      icon: Users,
      description:"Analytics is playing a pivotal role in healthcare by enhancing patient care, optimizing operational efficiency, and supporting medical research. Through advanced data analysis, healthcare providers can make more informed decisions, predict disease outbreaks, and personalize treatment plans.",
      imageSrc:"https://img.freepik.com/free-vector/medical-infographic-with-photo_52683-34055.jpg?t=st=1743576169~exp=1743579769~hmac=0d8e6ab2b0b59ba03b25765c9ff69610f75bf45dd7e65bd89ec9396ce41ab3f6&w=1380",
    },
    {
      title: "Retail",
      href: "/industries/retail",
      icon: Building,
      description:"Analytics is transforming the retail industry by enabling data-driven strategies that enhance customer experiences, optimize inventory management, and increase profitability. By analyzing customer data, retailers gain insights into buying behaviors, preferences, and trends, allowing them to tailor marketing campaigns and improve customer satisfaction.",
      imageSrc:"https://media.istockphoto.com/id/1387134070/photo/smart-store-management-systems-concept.jpg?s=612x612&w=0&k=20&c=zkk0Bxn5wvdL9SBlmAYx-hrZ_v_lQPxWVfocTj0HtHg=",
    },
    {
      title: "Manufacturing",
      href: "/industries/manufacturing",
      icon: Building,
      description:"Analytics is reshaping the manufacturing sector by driving efficiency, improving quality control, and enhancing decision-making processes. By analyzing data from production lines and equipment, manufacturers can predict maintenance needs, reduce downtime, and enhance overall productivity",
      imageSrc:"https://media.istockphoto.com/id/1475028474/photo/mature-man-energy-lecture-a.jpg?s=612x612&w=0&k=20&c=HUPnusa0Jni7pEUWy25dcymVfGO6KqlaZkhz0-V_Cd4=",
    },
    {
      title: "Human Resources",
      href: "/industries/hr",
      icon: Users,
      description:"Analytics is revolutionizing human resource management by enabling data-driven decisions related to recruitment, performance management, employee engagement, and retention. By analyzing workforce data, HR professionals can identify trends, optimize hiring strategies, and make informed decisions about talent management",
      imageSrc:"https://media.istockphoto.com/id/1437232420/vector/people-analytics-and-hr-analytics-concept-3d-illustration.jpg?s=612x612&w=0&k=20&c=EiMsHxI9xqQ0jPmEANEAeJLVAJiwHvfCQ00Yl7bF480=",
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-white to-repoz-light-blue">
          <div className="main-container">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-repoz-soft-black mb-6">
                Our <span className="text-repoz-blue">Industries</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Explore our comprehensive suite of AI-powered analytics and data services designed to drive innovation and growth for your business.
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

        {/* Industries Grid */}
        <section className="py-20 bg-white">
          <div className="main-container">
            <h2 className="text-3xl font-bold text-repoz-soft-black mb-12 text-center">Our Expertise Across Industries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industriesData.map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
                >
                  <div className="text-center mb-6">
                    {industry.icon && <industry.icon className="h-12 w-12 text-repoz-blue mx-auto mb-6" />}
                    <h3 className="text-2xl font-bold mb-4 text-repoz-soft-black">{industry.title}</h3>
                  </div>
                  {industry.imageSrc && (
                    <img src={industry.imageSrc} alt={industry.title} className="rounded-md shadow-sm mb-4" />
                  )}
                  <p className="text-gray-600 mb-6">{industry.description}</p>
                  <div className="text-center">
                    <div className="flex items-end justify-center h-16">
                      <Button
                        asChild
                        variant="outline"
                        className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300"
                      >
                        <Link to={industry.href}>
                          Learn More
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business with Our Services?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Schedule a consultation with our experts to discuss how our services can help you achieve your business goals.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors"
              >
                <Link to="/contact">Schedule a Meeting</Link>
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

export default Industries;