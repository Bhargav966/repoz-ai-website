import { useState } from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { ChevronRight, BarChart3, Users, ShoppingCart, Factory, Database, Brain, BadgeCheck, Code, PieChart, BrainCircuit, Bot, Building, Code2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Products = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const productsData = [
    {
      title: "BI Migration",
      href: "/products/bi-migration",
      icon: BarChart3,
      description: "Seamlessly migrate your business intelligence tools",
      children: [
        {
          title: "Meta Insight",
          description: "Complete analysis of your source platform",
          href: "/try-for-free",
          icon: BarChart3,
        },
        {
          title: "Report Estimator",
          description: "Quick estimates for migrating from various BI platforms",
          href: "/try-for-free",
          icon: BadgeCheck,
        },
        {
          title: "Auto Test",
          description: "Navigating your testing journey smoothly.",
          href: "/try-for-free",
          icon: Code,
        },
        {
          title: "LineageX",
          description: "Interactive visualization of data flow and dependencies.",
          href: "try-for-free",
          icon: PieChart,
        },
      ],
      imageSrc: "https://www.mu-sigma.com/wp-content/uploads/2024/12/Casestudy-Thumbnails-v2_Key-Steps-for-Seamless-BI-Platform-Migration-A-Guide-to-Data-Driven-Success.jpg"
    },
    {
      title: "Agent Studio Implementation",
      href: "/products/agent-studio-implementation",
      icon: BrainCircuit,
      description: [
        "Deploy purpose-built AI agents that automate workflows, analyze data, and provide actionable insights across your organization.",
        "Agent Studio enables organizations to build, train, and deploy intelligent agents tailored to their specific workflows. With its intuitive interface and low-code tools, teams can quickly implement automation, integrate with enterprise systems, and optimize operations across various industries."
      ],
      imageSrc: "https://www.damcogroup.com/wp-content/uploads/2024/09/agentforce-ai.jpg"
    },
    {
      title: "AI Agents",
      href: "/products/ai-agents",
      icon: Bot,
      description: "Specialized AI agents for business intelligence",
      children: [
        {
          title: "Viz Agent",
          description: "AI-powered report generation from Excel and CSV data",
          href: "/try-for-free",
          icon: PieChart
        },
        {
          title: "Bi and Data Engineering",
          description: "AI-powered report combining seamless BI with automated Data Engineering insights using just a single prompt.",
          href: "/products/ai-agents",
          icon: Code2Icon
        },
        {
        title:"Copilot Agent",
        description: "AI-powered agent that integrates with Microsoft Copilot to enhance data analysis and reporting.",
        href: "https://copilotstudio.microsoft.com/environments/Default-b0bb4b52-58d1-4d0d-b9fd-d852621e22dd/bots/cr0a0_agent3PPOLX/canvas?__version__=2&enableFileAttachment=true",
        icon: Code
      }
      ],
      imageSrc: "https://cdn.analyticsvidhya.com/wp-content/uploads/2024/11/Using-AI-Agents-to-Create-Customized-Customer-Experiences-1.webp"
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
                Explore Our <span className="text-repoz-blue">AI Products</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover our suite of AI-powered products designed to solve your business challenges.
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

        {/* Products Section */}
        <section className="py-20 bg-gray-100">
          <div className="main-container">
            <h2 className="text-3xl font-bold text-repoz-soft-black mb-12 text-center">Our Products</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productsData.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  {product.imageSrc && (
                    <img src={product.imageSrc} alt={product.title} className="w-full h-48 object-cover" />
                  )}
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      {product.icon && <product.icon className="h-8 w-8 text-repoz-blue mr-3" />}
                      <h3 className="text-xl font-semibold text-repoz-soft-black">{product.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    {product.children && product.children.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold text-gray-700 mb-2">Explore Tools</h4>
                        <ul>
                          {product.children.map((child, childIndex) => (
                            <li key={childIndex} className="mb-2">
                              <Button
                                asChild
                                variant="outline"
                                className="w-full text-left border-gray-300 hover:bg-gray-50 transition-colors"
                              >
                                <Link
                                  to={child.href}
                                  target={product.title === 'BI Migration' ? "_blank" : undefined}
                                  className="flex items-center w-full"
                                >
                                  {child.icon && <child.icon className="h-5 w-5 text-repoz-blue mr-2" />}
                                  <span>{child.title}</span>
                                  <ChevronRight className="ml-auto h-4 w-4 text-gray-400" />
                                </Link>
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {/* {!product.children && (
                      <Button
                        asChild
                        variant="outline"
                        className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 mt-4 w-full"
                      >
                        <Link target={product.title === 'BI Migration' ? "_blank" : undefined} to={product.href}>
                          Learn More
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    )} */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Industry with AI?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Schedule a consultation with our experts to discuss how our AI solutions can address your industry-specific challenges.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors"
              >
                Schedule a Meeting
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

export default Products;