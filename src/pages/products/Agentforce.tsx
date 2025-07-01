import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Shield,
  Zap,
  Workflow,
  BarChart,
  Search,
  Layers,
  Settings,
  Bot,
  Building,
  BarChart3,
  LineChart,
  Badge,
  BadgeCheck,
  User,
  User2,
  Users2Icon,
  UserPlus2Icon,
  CheckCircle,
  Database,
  Layers3,
  Rocket,
  Lightbulb,
  Clock,
  Globe,
  Star
} from "lucide-react";

const Agentforce = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      title: "Certified Expertise",
      description:
        "Our team holds multiple Salesforce Consulting Data Cloud and Agentforce Implementation Services AI certifications, ensuring your implementation follows industry best practices and maximizes ROI.",
      icon: <BadgeCheck className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Industry Experience",
      description:
        "With years of experience across diverse domains, we bring deep industry knowledge to customize Data Cloud and Agentforce Implementation Services solutions to your specific needs.",
      icon: <Users2Icon className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Proven Results",
      description:
        "Our track record speaks for itself, with successful implementations that deliver measurable improvements in customer satisfaction and agent productivity.",
      icon: <CheckCircle className="h-6 w-6 text-repoz-blue" />,
    },
  ];

  const industryAgents = [
    {
      icon: <Database className="h-6 w-6 text-repoz-blue" />,
      industry: "Salesforce Consulting Data Cloud Integration",
      badge: "Pre-requisite for Agentforce Implementation Services",
      description: "Harness the power of Salesforce Consulting Data Cloud to provide your agents with comprehensive, unified customer profiles.",
      agents: [
        "Data modeling and architecture",
        "Real-time data integration",
        "Unified customer profiles",
        "Custom AI-driven insights",
      ],
      href: "/services/data-cloud-integration",
    },
    {
      icon: <Bot className="h-6 w-6 text-repoz-blue" />,
      industry: "Agentforce Implementation & Guidance",
      description: "End-to-end support for setting up, customizing, and optimizing Agentforce Implementation Services solutions tailored to your unique business needs.",
      agents: [
        "Custom Agentforce Implementation Services setup and configuration",
        "Agent workflow optimization",
        "Training and user adoption",
        "Ongoing support and maintenance",
      ],
      href: "/services/agentforce-guidance",
    },
    {
      icon: <Layers3 className="h-6 w-6 text-repoz-blue" />,
      industry: "Mulesoft Integration",
      description: "Seamlessly connect Agentforce Implementation Services with your existing systems using Mulesoft for enhanced interoperability and data flow.",
      agents: [
        "API-led connectivity",
        "Legacy system integration",
        "Real-time data synchronization",
        "Secure data exchange",
      ],
      href: "/services/mulesoft-integration",
    },
  ];

  const whyChooseUs = [
    {
      title: "Pioneer Expertise",
      description: "We've been at the forefront of Agentforce Implementation Services and Data Cloud since their inception, giving us unmatched expertise in the field.",
      icon: <Rocket className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "AI Specialists",
      description: "Our team includes certified Agentforce Implementation Services AI specialists who understand how to maximize the potential of AI in your customer interactions.",
      icon: <Lightbulb className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Rapid Implementation",
      description: "Our proven methodology ensures quick deployment, allowing you to start seeing ROI from your Agentforce Implementation Services investment faster.",
      icon: <Clock className="h-6 w-6 text-repoz-blue" />,
    },
    {
      title: "Cross-Domain Experience",
      description: "From retail to healthcare, financial services to manufacturing, we've successfully implemented Agentforce Implementation Services across diverse industries.",
      icon: <Globe className="h-6 w-6 text-repoz-blue" />,
    },
  ];

  const clientReviews = [
    {
      quote: "The expertise that this team brought to our Agentforce implementation was exceptional. They understood our unique needs and delivered a solution that has transformed our customer service operations.",
      name: "Sarah Johnson",
      title: "CIO, Global Retail Corp",
      avatar: "/lovable-uploads/d66c107c-a5be-4dd0-9d54-b144a3b67d74.png"
    },
    {
      quote: "Their integration of Data Cloud with our Agentforce implementation has given our agents unprecedented insight into customer needs. The result has been faster resolution times and higher satisfaction scores.",
      name: "Michael Chen",
      title: "VP of Customer Experience, FinTech Solutions",
      avatar: "/lovable-uploads/d66c107c-a5be-4dd0-9d54-b144a3b67d74.png"
    },
    {
      quote: "What impressed me most was how they seamlessly connected our legacy systems to Agentforce Implementation Services using Mulesoft. It was a complex project, but their team made it look easy.",
      name: "Alex Rodriguez",
      title: "Director of Technology, Healthcare Innovations",
      avatar: "/lovable-uploads/d66c107c-a5be-4dd0-9d54-b144a3b67d74.png"
    }
  ];

  const renderStars = () => {
    return (
      <div className="flex mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white relative overflow-hidden">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-repoz-blue opacity-5 rounded-full blur-3xl -z-10 animate-float"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-repoz-blue opacity-5 rounded-full blur-3xl -z-10 animate-float animation-delay-2000"></div>
          <div className="main-container">
            <div className="max-w-7xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Agentforce Implementation Services Platform
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
              >
                Unlock The Power Of{" "}
                <span className="text-blue-500">Salesforce Consulting Data Cloud & Agentforce Implementation Services</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
               Tailored Solutions for Seamless Customer Interactions Across All Domains.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <a href="/Contact">
                <Button
                 size="lg"
                 className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                >
                 Watch Demos
                 <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                </a>
                <a href="#services" className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3 h-[45px] text-center"
                >
                  Explore Our Services
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="main-container grid grid-cols-2 gap-10">
            <div className="max-w-4xl mx-auto ">
              <h2 className="text-5xl font-semibold text-repoz-soft-black mb-4">Salesforce AI is not only about <span className="text-repoz-blue">Agentforce Implementation Services</span></h2>
              <p className="text-lg text-gray-600 mb-6">
              Salesforce Consulting has a vast ecosystem of products, applications, and partners that can help leverage AI capabilities. With the right integrations, rules, and structures established, you can be sure that your data are secured and the system is at its full capacity.
              </p>
              <p className="text-lg text-gray-600 mb-6">
              Our consultants can answer all your questions, dispel doubts, and guide you step-by-step through decision-making, customization, and implementation. We focus on understanding your unique business objectives and gathering requirements to design customized AI solutions that deliver tangible value.
              </p>
              <p className="text-lg text-gray-600">
              Our team specializes in not only Salesforce AI consulting but also Salesforce Consulting administration, customization, and development. Also, our services do not stop at go-live. We are available for ongoing support so you can continuously optimize and expand your AI initiatives. Let our team of consultants be your creative and technical problem-solvers.
              </p>
            </div>
            <div>
              <img src="/salesforce_cover_image1.png" alt="image1" className="h-[570px]"/>

            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-semibold  text-repoz-soft-black mb-4">Transforming Customer Engagement with</h2>
              <h2 className="text-blue-500 text-4xl font-semibold mb-4">Salesforce Consulting Excellence</h2>
              <p className="text-md text-gray-600 max-w-3xl mx-auto">
              We specialize in delivering comprehensive Salesforce Consulting solutions that leverage the power of Data Cloud and Agentforce Implementation Services to create seamless, intelligent customer interactions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Solutions Section */}
        <section id="services" className="py-16 bg-white">
          <div className="main-container ">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-repoz-soft-black mb-4">
                Our <span className="text-blue-500">Comprehensive Services</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Data Cloud is the foundation for Agentforce Implementation Services success. Our end-to-end solutions ensure your Salesforce Consulting investment delivers maximum value.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 h-[600px] m-auto w-[1300px]">
              {industryAgents.map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col justify-between rounded-xl p-8 min-h-[520px] h-full border shadow-sm bg-white ${
                    index === 0 ? "border-blue-800 border-2" : "border-gray-300"
                  }`}
                >
                  <div>
                    <div className="mb-4 p-3 bg-blue-100 inline-block rounded-lg">
                      {industry.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">
                      {industry.industry}
                    </h3>
                    {industry.badge && (
                      <div className="inline-block text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-600 rounded mb-4">
                        {industry.badge}
                      </div>
                    )}
                    <p className="text-gray-600 mb-6">{industry.description}</p>
                    <ul className="space-y-3 mb-6">
                      {industry.agents.map((agent, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                          <span className="text-gray-700">{agent}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={industry.href}
                    className="mt-auto inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-repoz-blue hover:bg-blue-600 transition-colors duration-300"
                  >
                    Learn More
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section - Updated based on the image */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <div className="relative mb-6">
                <img
                  src="/agentforce-choose.avif"
                  alt="AI agent dashboard"
                  className="rounded-lg w-full object-cover h-84 z-10 relative"
                />
                <div className="absolute top-[-20px] left-[-30px] bg-[#eae6fc] rounded-full w-[100px] h-[100px] "></div>
                <div className="absolute bottom-[-30px] right-[-20px] bg-[#eae6fc] rounded-full w-[100px] h-[100px] "></div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-3xl font-bold">
                  Why <span className="text-blue-500">Choose Us</span>
                </span>
                <h2 className="text-repoz-soft-black mb-6 mt-[30px] w-[600px]">
                  With our deep expertise in Salesforce Consulting technologies and commitment to your success, we're the ideal partner for your Agentforce Implementation Services journey.
                </h2>
                <div className="space-y-4">
                  {whyChooseUs.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="mr-3">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-repoz-soft-black">{item.title}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Client Reviews Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-repoz-soft-black mb-2">What Our <span className="text-blue-500">Clients Say</span></h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Success stories from organizations that have transformed their customer interactions with our Agentforce Implementation Services solutions.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {clientReviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 flex flex-col h-full"
                >
                  {renderStars()}
                  <p className="text-gray-700  mb-6 flex-grow">"{review.quote}"</p>
                  <div className="flex items-center mt-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 mr-4">
                      <img 
                        src={review.avatar} 
                        alt={review.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-repoz-soft-black">{review.name}</h4>
                      <p className="text-gray-600 text-sm">{review.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">
                Ready to Deploy AI Agents in Your Business?
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Schedule a consultation with our experts to discover how Agentforce Implementation Services can transform your operations and drive business results.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="/Contact">
                <Button
                  size="lg"
                  className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
                >
                  Get Started Today
                </Button>
                </a>
                
              </div>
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

export default Agentforce;