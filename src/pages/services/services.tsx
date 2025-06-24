import { useState } from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { ChevronRight, BarChart3, Users, ShoppingCart, Factory, Database, Brain, BadgeCheck, Code, PieChart, BrainCircuit, Bot, Building, ArrowUpRight, Cloud, LineChart, Briefcase, LayoutDashboard, Table2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { sub } from "date-fns";

const Services = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const servicesData = [
    {
    title: "Microsoft Copilot Studio",
    href: "/products/agent-studio-implementation",
    description: "Deploy copilots directly within Microsoft Teams to assist employees with task automation, knowledge retrieval, and workflow optimization.",
    icon: BrainCircuit,
    children: [
      {
        title: "",
        description: "Leverage Microsoft Copilot Studio to design, build, and deploy AI-powered copilots tailored to your business needs. Enable task automation, conversational intelligence, and seamless integration across Microsoft 365 and enterprise systems.",
        href: "/products/agent-studio-implementation",
        subChildren: []
      }
    ],
    imageSrc: "/MicrosoftCopilotStudio.PNG",
    subChildren: []
  },
  {
    title: "Salesforce Agentforce",
    href: "/products/agent-studio-implementation",
    icon: Brain,
    description: "Deploy AI agents to automate tasks, streamline workflows,and boost productivity across your business.",
    children: [
      {
        description: "Agent Studio enables organizations to build, train, and deploy intelligent agents tailored to their specific workflows. With its intuitive interface and low-code tools, teams can quickly implement automation, integrate with enterprise systems, and optimize operations across various industries.",
        title: "",
        href: "/products/agent-studio-implementation",
        subChildren: []
      }
    ],
    imageSrc: "https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg",
    subChildren: []
  },
    {
    title: "Agentic Analytics",
    href: "/services/agentic-analytics",
    icon: Bot,
    children: [
      {
        title: "Tableau Next with Agentforce", href: "/services/agentic-analytics/tableau-next-agentforce", icon: ArrowUpRight,
        subChildren: []
      },
      {
        title: "Microsoft Copilot Data Agent", href: "/services/agentic-analytics/microsoft-copilot-data-agent", icon: Code,
        subChildren: []
      }
    ],
    imageSrc: "https://cdn.analyticsvidhya.com/wp-content/uploads/2024/11/Using-AI-Agents-to-Create-Customized-Customer-Experiences-1.webp",
    subChildren: []
  },
    {
      title: "Agentic Analytics",
      href: "/services/agentic-analytics",
      icon: BarChart3,
      children: [
        { title: "Tableau Next with Agentforce", href: "/services/agentic-analytics/tableau-next-agentforce", icon: ArrowUpRight },
        { title: "Microsoft Copilot Data Agent", href: "/services/agentic-analytics/microsoft-copilot-data-agent", icon: Cloud }
        
      ],
      imageSrc: "https://www.damcogroup.com/wp-content/uploads/2024/09/agentforce-ai.jpg"
    },
    {
      title: "Tableau",
      href: "/services/tableau",
      icon: BarChart3,
      children: [
        { title: "Tableau Next", href: "/services/tableau/next", icon: ArrowUpRight },
        { title: "Tableau Server to Cloud Migration", href: "/services/tableau/tableau-server-to-cloud", icon: Cloud },
        { title: "Tableau Accelerators", href: "/services/tableau/tableau-accelerators", icon: LineChart },
        { title: "Consulting", href: "/services/tableau/consulting", icon: Briefcase },
        { title: "Tableau Gallery", href: "/services/tableau/gallery", icon: LayoutDashboard }
      ],
      imageSrc: "https://miro.medium.com/v2/resize:fit:780/1*3rt9Poxf3YgAIJCfA1am1w.jpeg"
    },
    {
      title: "Power BI",
      href: "/services/power-bi",
      icon: LineChart,
      children: [
        { title: "Power Platform", href: "/services/power-bi/platform", icon: LayoutDashboard },
        { title: "Fabric Migration", href: "/services/power-bi/fabric-migration", icon: Cloud },
        { title: "Implementation", href: "/services/power-bi/implementation", icon: Code },
        { title: "Consulting", href: "/services/power-bi/consulting", icon: Briefcase },
        { title: "Gallery", href: "/services/power-bi/gallery", icon: LayoutDashboard }
      ],
      imageSrc: "https://static.wixstatic.com/media/132e12_8d634ab29cfb4c46b8d3a4e245fec3fd~mv2.png/v1/fill/w_568,h_252,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/132e12_8d634ab29cfb4c46b8d3a4e245fec3fd~mv2.png"
    },
    {
      title: "Salesforce",
      href: "/services/salesforce",
      icon: Cloud,
      children: [
        { title: "Data Cloud", href: "/services/salesforce/data-cloud", icon: Database },
        { title: "Agentforce", href: "/services/salesforce/agentforce", icon: BrainCircuit,
          subChildren: [
            { title: "Intelligent Agents", href: "/products/Agentforce/intelligent-agents", icon: Code },
            { title: "Agent Studio ", href: "/products/Agentforce/studio", icon: Users },
            { title: "Industry Solutions", href: "/products/Agentforce/solutions", icon: Briefcase }
          ]
        },
        { title: "Consulting", href: "/services/salesforce/consulting", icon: Briefcase }
      ],
      imageSrc: "https://silverlinecrm.com/wp-content/uploads/2023/07/AdobeStock_589427987-1024x640.jpeg"
    },
    {
      title: "Snowflake",
      href: "/services/snowflake",
      icon: Database,
      children: [
        { title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Database },
        { title: "Implementation", href: "/services/snowflake/implementation", icon: Code },
        { title: "Optimization", href: "/services/snowflake/optimization", icon: BarChart3 },
        { title: "Consulting", href: "/services/snowflake/consulting", icon: Briefcase }
      ],
      imageSrc: "https://www.datameer.com/wp-content/uploads/2021/08/How-to-Optimize-Your-Data-Stack-on-Snowflake.png--924x512.png"
    },
    {
      title: "AI Consulting",
      href: "/services/ai-consulting",
      icon: BrainCircuit,
      children: [
        { title: "AI Transformation", href: "/services/ai-consulting/transformation", icon: ArrowUpRight },
        { title: "Implementation", href: "/services/ai-consulting/implementation", icon: Code },
        { title: "Strategy", href: "/services/ai-consulting/strategy", icon: Briefcase }
      ],
      imageSrc: "https://i0.wp.com/www.colaberry.com/wp-content/uploads/2023/11/ai-data-analytics-scaled.jpeg?resize=2000%2C1200&ssl=1"
    },
    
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
                Industry-Specific <span className="text-repoz-blue">AI Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Our AI-powered analytics and data solutions are tailored to address the unique challenges across various industries.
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

        {/* Services Section */}
        <section className="py-20 bg-gray-100">
          <div className="main-container">
            <h2 className="text-3xl font-bold text-repoz-soft-black mb-12 text-center">Our Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicesData.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  {service.imageSrc && (
                    <img
                      src={service.imageSrc}
                      alt={service.title}
                      className="w-full h-48 object-fill border-b border-gray-500"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      {service.icon && <service.icon className="h-8 w-8 text-repoz-blue mr-3" />}
                      <Link className="text-xl font-semibold text-repoz-soft-black" to={service.href}>
                        {service.title}
                      </Link>
                    </div>

                    {service.children && service.children.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold text-gray-700 mb-2">Explore Offerings</h4>
                        <ul>
                          {service.children.map((child, childIndex) => (
                            <li key={childIndex} className="mb-2">
                              {child.title ? (
                                <Button
                                  asChild
                                  variant="outline"
                                  className="w-full text-left border-gray-500 hover:bg-gray-50 transition-colors"
                                >
                                  <Link to={child.href} className="flex items-center w-full">
                                    {child.icon && <child.icon className="h-5 w-5 text-repoz-blue mr-2" />}
                                    <span className="flex-1 truncate whitespace-nowrap overflow-hidden text-ellipsis block">{child.title}</span>
                                    <ChevronRight className="ml-auto h-4 w-4 text-gray-400" />
                                  </Link>
                                </Button>
                              ) : (
                                <p className="text-gray-600 text-sm">{service.description}</p>
                              )}
                               {child.subChildren && child.subChildren.length > 0 && (
                                <ul className="ml-4 mt-2  border-gray-300 pl-4">
                                  {child.subChildren.map((sub, subIndex) => (
                                    <li key={subIndex} className="mb-1">
                                      <Link
                                        to={sub.href}
                                        className="flex items-center text-sm text-gray-700  border border-gray-400 rounded-sm transition-colors py-1"
                                      >
                                        {sub.icon && <sub.icon className="h-4 w-4 mr-3 ml-2 text-repoz-blue" />}
                                        {sub.title}
                                        <ChevronRight className="ml-auto h-4 w-4 text-gray-400 mr-3" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                            
                          ))}
                        </ul>
                      </div>
                    )}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform your industry with AI?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Schedule a consultation with our experts to discuss how our AI solutions can address your industry-specific challenges.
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

export default Services;