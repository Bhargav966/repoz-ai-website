import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, Check, BarChart, LineChart, PieChart } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    name: "BI Migration",
    icon: <BarChart className="h-6 w-6 text-repoz-blue" />,
    description: "Seamlessly migrate your business intelligence tools with our advanced migration suite, preserving all your data insights and dashboards.",
    link: "/bi-migration",
    imgsrc:"https://www.mu-sigma.com/wp-content/uploads/2024/12/Casestudy-Thumbnails-v2_Key-Steps-for-Seamless-BI-Platform-Migration-A-Guide-to-Data-Driven-Success.jpg",
    highlights: ["Automated dashboard conversion", "Cost reduction up to 70%", "Zero business disruption", "Preserve historical BI data integrity","Future-proof your BI infrastructure" ]
  },
  {
    name: "Agent Studio Implementation",
    icon: <LineChart className="h-6 w-6 text-repoz-blue" />,
    description: "Deploy AI-powered agents to automate workflows, analyze data, and provide actionable business intelligence across your organization.",
    link: "/products/agent-studio-implementation",
    imgsrc:"https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg",
    highlights: ["AI workflow automation", "24/7 data analysis", "Self-learning capabilities","Extend your Salesforce capabilities with AI agents","Empower your team with intelligent Salesforce assistants" ]
  },
  {
    name: "AI Agents",
    icon: <PieChart className="h-6 w-6 text-repoz-blue" />,
    description: "Choose from our catalog of specialized AI agents designed to tackle specific business intelligence and data engineering challenges.",
    link: "/products/ai-agents",
    imgsrc:"https://cdn.analyticsvidhya.com/wp-content/uploads/2024/11/Using-AI-Agents-to-Create-Customized-Customer-Experiences-1.webp",
    highlights: ["Pre-built specialized agents", "Custom agent development", "Easy integration with existing tools","Unlock new insights with intelligent AI entities","Scale your data operations with autonomous AI workers"]
  }
];

const FeaturedProducts = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section className="py-15 bg-gradient-to-b from-white to-slate-50">
      <div className="main-container">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block bg-repoz-light-blue text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
          >
            Our Solutions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-repoz-soft-black mb-6"
          >
            AI-Powered Solutions for Modern Businesses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Our suite of products helps organizations streamline operations, gain valuable insights, and make better decisions with the power of AI.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={mainControls}
          className="flex flex-col lg:flex-row gap-8 lg:gap-10"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex-1 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    {product.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-repoz-soft-black">{product.name}</h3>
                </div>
                <p className="text-gray-600 mb-6">{product.description}</p>
                {product.imgsrc && (
                  <div className="mb-6"> {/* Added some margin below the image */}
                    <img src={product.imgsrc} alt={product.name} className="w-full h-auto rounded-md" />
                  </div>
                )}
              </div>

              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {product.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <div className="flex-shrink-0 h-5 w-5 rounded-full bg-repoz-light-blue flex items-center justify-center mt-0.5">
                        <Check className="h-3 w-3 text-repoz-blue" />
                      </div>
                      <span className="ml-3 text-gray-700 text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between items-center">
                  <Button
                    asChild
                    variant="outline"
                    className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300"
                  >
                    <Link
                      target={product.name === "BI Migration" ? "_blank" : undefined}
                      to={product.link}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300"
                  >
                    <Link
                      target={product.name === "BI Migration" ? "_blank" : undefined}
                      to={product.link}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>


      </div>
    </section>
  );
};

export default FeaturedProducts;