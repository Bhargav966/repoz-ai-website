
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Database, Brain, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    name: "BI Migration Suite",
    icon: <Database className="h-8 w-8 text-blue-600" />,
    description: "Enterprise-grade migration platform that seamlessly transforms your legacy BI infrastructure to modern analytics solutions with zero downtime and guaranteed data integrity.",
    link: "/bi-migration",
    imgsrc: "https://www.mu-sigma.com/wp-content/uploads/2024/12/Casestudy-Thumbnails-v2_Key-Steps-for-Seamless-BI-Platform-Migration-A-Guide-to-Data-Driven-Success.jpg",
    highlights: [
      "Automated dashboard conversion with 99.9% accuracy",
      "Cost reduction up to 70% vs traditional migration",
      "Zero business disruption during transition",
      "Preserve complete historical data lineage",
      "Future-proof architecture for scalability"
    ],
    metrics: { success: "500+", time: "80%", accuracy: "99.9%" }
  },
  {
    name: "Agent Studio Implementation",
    icon: <Brain className="h-8 w-8 text-blue-600" />,
    description: "Deploy intelligent AI agents that automate complex workflows, provide real-time insights, and extend your Salesforce capabilities with autonomous decision-making.",
    link: "/products/agent-studio-implementation",
    imgsrc: "https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg",
    highlights: [
      "24/7 automated workflow processing",
      "Self-learning AI with continuous improvement",
      "Native Salesforce Agentforce integration",
      "Intelligent business process automation",
      "Scalable enterprise-grade deployment"
    ],
    metrics: { productivity: "300%", uptime: "99.9%", automation: "85%" }
  },
  {
    name: "AI Agent",
    icon: <Zap className="h-8 w-8 text-blue-600" />,
    description: "Access our comprehensive library of specialized AI agents, each engineered for specific business intelligence and data engineering challenges with custom development available.",
    link: "/products/ai-agents",
    imgsrc: "https://cdn.analyticsvidhya.com/wp-content/uploads/2024/11/Using-AI-Agents-to-Create-Customized-Customer-Experiences-1.webp",
    highlights: [
      "50+ pre-built specialized AI agents",
      "Custom agent development for unique needs",
      "Seamless integration with existing tools",
      "Advanced natural language processing",
      "Enterprise security and compliance"
    ],
    metrics: { agents: "50+", integration: "100%", satisfaction: "98%" }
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
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="py-[3%] bg-white">
      <div className="main-container">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <span className="inline-block bg-blue-50 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full">
              Our Solutions
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              AI-Powered Solutions for
              <br />
              <span className="text-blue-600">Modern Enterprise</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your business operations with our comprehensive suite of AI-driven solutions designed for enterprise-scale challenges.
            </p>
          </motion.div>
        </div>

        {/* Products Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={mainControls}
          className="space-y-12"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`grid lg:grid-cols-12 gap-12 items-center ${
                index % 2 === 1 ? 'lg:direction-reverse' : ''
              }`}
            >
              {/* Content Column */}
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="space-y-6">
                  {/* Product Header */}
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-50 rounded-xl">
                      {product.icon}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900">{product.name}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900">Key Features</h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {product.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center mt-0.5">
                            <Check className="h-3 w-3 text-blue-600" />
                          </div>
                          <span className="text-gray-700 text-sm leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Metrics */}
                  <div className="flex items-center space-x-8 py-4">
                    {Object.entries(product.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{value}</div>
                        <div className="text-sm text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition-all duration-300"
                    >
                      <Link
                        target={product.name === "BI Migration Suite" ? "_blank" : undefined}
                        to={product.link}
                      >
                        Explore Solution
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition-all duration-300"
                    >
                      <Link
                        target={product.name === "BI Migration Suite" ? "_blank" : undefined}
                        to={product.link}
                      >
                        View Demo
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Image Column */}
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-4">
                    <img
                      src={product.imgsrc}
                      alt={product.name}
                      className="w-full h-auto rounded-xl object-cover"
                    />
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-xl shadow-lg">
                    <img src="./logo.png" alt="" className="h-6 w-6"/>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Check className="h-5 w-5 text-white" />
                  </div>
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
