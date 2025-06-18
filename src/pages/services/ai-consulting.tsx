import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Database, Code, BarChart3, Briefcase, BrainCircuit, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AIConsulting = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const aiConsultingData = {
    title: "AI Consulting",
    href: "/services/ai-consulting",
    icon: BrainCircuit,
    children: [
      { title: "AI Transformation", href: "/services/ai-consulting/transformation", icon: ArrowUpRight },
      { title: "Implementation", href: "/services/ai-consulting/implementation", icon: Code },
      { title: "Strategy", href: "/services/ai-consulting/strategy", icon: Briefcase }
    ],
    imageSrc: "/images/ai-consulting.svg"
  };

  const benefits = [
    "Develop a clear AI vision and roadmap for your organization.",
    "Identify key business opportunities where AI can drive significant impact.",
    "Build and deploy custom AI solutions tailored to your specific needs.",
    "Integrate AI seamlessly into your existing systems and workflows.",
    "Improve efficiency, automate tasks, and gain valuable insights from your data.",
    "Stay ahead of the curve with the latest advancements in artificial intelligence.",
  ];

  const aiConsultingDetails = {
  strategicGuidance: {
    title: "Strategic Guidance",
    description: "Define a comprehensive AI strategy tailored to your organization’s goals, capabilities, and data readiness.",
    features: [
      "AI Maturity Assessment",
      "Roadmap & Use Case Prioritization",
      "Executive Workshops",
      "Change Management Planning",
      "Governance Framework Setup",
      "Success Metrics Definition"
    ],
    imageSrc: "https://www.sorenkaplan.com/wp-content/uploads/2025/05/1741831729606x193604914057632360-feature.jpg"
  },
  customSolutions: {
    title: "Custom Solutions",
    description: "Develop and deploy bespoke AI models and applications that solve your unique business challenges.",
    features: [
      "Machine Learning Model Development",
      "Natural Language Processing",
      "Computer Vision Systems",
      "Recommendation Engines",
      "Conversational AI Bots",
      "Edge AI Deployments"
    ],
    imageSrc: "https://www.samyak.com/wp-content/uploads/2024/08/Personalized-Learning-with-Custom-AI-Solutions-in-Education-768x512.webp"
  },
  improvedEfficiency: {
    title: "Improved Efficiency",
    description: "Automate and optimize your workflows to reduce manual effort and accelerate decision-making processes.",
    features: [
      "Intelligent Task Automation",
      "Workflow Orchestration",
      "Predictive Maintenance Insights",
      "Real-time Monitoring Dashboards",
      "Resource Optimization Techniques",
      "Anomaly Detection"
    ],
    imageSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFdk6DAsLp_jOz4A1fCFaCjVa5tSchRBC6Kw&s"
  },
  dataDrivenInsights: {
    title: "Data-Driven Insights",
    description: "Leverage AI-powered analytics to uncover hidden patterns, forecast trends, and drive strategic decisions.",
    features: [
      "Predictive Analytics",
      "Customer Segmentation",
      "Demand Forecasting",
      "Sentiment Analysis",
      "Prescriptive Recommendations",
      "Automated Reporting"
    ],
    imageSrc: "https://media.licdn.com/dms/image/v2/D4E12AQEyZ3_rx1jz9w/article-cover_image-shrink_720_1280/B4EZT_oA8MGgAI-/0/1739455468657?e=2147483647&v=beta&t=HmjHz8SjCP2EMWFCWZs0EOM-PSaWroDAtakkuvOosOU"
  }
};

const fadeConfig = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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
                AI Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Transform your <span className="text-blue-600">Business</span> with expert AI Consulting
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert AI consulting services help you harness the power of artificial intelligence to drive innovation, improve efficiency, and achieve your business objectives.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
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
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Learn More About Our AI Consulting Expertise
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Explore our AI Consulting Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of AI consulting services to guide you through every stage of your AI journey.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aiConsultingData.children.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    <service.icon className="h-6 w-6 text-repoz-blue" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600 mb-6">
                    {service.title === "AI Transformation" && "Define your AI vision, identify opportunities, and develop a strategic roadmap for AI adoption across your organization."}
                    {service.title === "Implementation" && "Leverage our expertise to build, deploy, and integrate custom AI solutions that address your specific business challenges."}
                    {service.title === "Strategy" && "Gain strategic guidance on how to best leverage AI to achieve your business goals, improve decision-making, and drive innovation."}
                  </p>
                  
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key Benefits of AI Consulting</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Unlock strategic value, operational efficiency, and innovative solutions with our AI expertise.
              </p>
            </div>

            <Tabs defaultValue="strategicGuidance" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.keys(aiConsultingDetails).map(key => (
                  <TabsTrigger key={key} value={key} className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">
                    {aiConsultingDetails[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.entries(aiConsultingDetails).map(([key, { title, description, features, imageSrc }]) => (
                <TabsContent key={key} value={key}>
                  <motion.div {...fadeConfig} transition={{ duration: 0.5 }} className="glass-card rounded-xl overflow-hidden">
                    <div className="grid md:grid-cols-2">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">{title}</h3>
                        <p className="text-gray-600 mb-6">{description}</p>
                        <div className="space-y-3 mb-6">
                          {features.map((feature, i) => (
                            <div key={i} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue mt-0.5 mr-3" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue p-8 flex items-center justify-center">
                        <img src={imageSrc} alt={title} className="w-full h-64 object-cover" />
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>


        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block bg-repoz-light-blue text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                  Benefits
                </span>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">
                  Why choose our AI Consulting Services?
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                      <p className="text-gray-600">{benefit}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-8"
              >
                <div className="mb-6">
                  <img
                    src="https://www.shutterstock.com/image-photo/2024-concept-programmer-people-working-600nw-2320597115.jpg"
                    alt="AI Consulting platform"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to unlock the potential of AI for your business?</h3>
                  <p className="text-gray-600 mb-4">
                    Our experienced AI consultants are here to guide you through the complexities of artificial intelligence and help you achieve your strategic goals.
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
              </motion.div>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our AI Consulting Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a client-centric and results-oriented approach to deliver impactful AI consulting services.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Understand Your Business",
                  description: "We begin by gaining a deep understanding of your business objectives, challenges, and existing infrastructure.",
                },
                {
                  step: "Identify AI Opportunities",
                  description: "Our experts analyze your business processes and data to identify key areas where AI can deliver the most value.",
                },
                {
                  step: "Develop a Tailored AI Strategy",
                  description: "We work with you to create a customized AI strategy and roadmap that aligns with your specific goals and resources.",
                },
                {
                  step: "Design and Implement AI Solutions",
                  description: "Our team of experienced data scientists and engineers design, develop, and deploy AI solutions tailored to your needs.",
                },
                {
                  step: "Integrate with Existing Systems",
                  description: "We ensure seamless integration of AI solutions with your current systems and workflows for optimal performance.",
                },
                {
                  step: "Provide Ongoing Support and Guidance",
                  description: "We offer continuous support and guidance to help you maximize the benefits of your AI investments and adapt to evolving needs.",
                },
              ].map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-repoz-blue text-white flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    {index < 5 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-repoz-blue bg-opacity-30 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="glass-card rounded-xl p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">{phase.step}</h3>
                    <p className="text-gray-600">{phase.description}</p>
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
              <h2 className="text-3xl font-bold mb-6">Ready to transform your business with AI?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our AI consulting experts to discuss your specific needs and learn how we can help you leverage the power of artificial intelligence.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
                <Link to="/contact"><ArrowRight className="ml-2 h-5 w-5" /></Link>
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

export default AIConsulting;