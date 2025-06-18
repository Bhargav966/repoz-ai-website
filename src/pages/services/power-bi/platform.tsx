import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Puzzle, Cloud, LayoutDashboard, Database, Users, Code } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PowerPlatform = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Power Apps Development",
      description:
        "Build custom business applications with low-code that connect to your data and work across web and mobile.",
      icon: <Puzzle className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-platform/power-apps",
    },
    {
      title: "Power Automate Workflows",
      description:
        "Automate repetitive tasks and business processes with powerful workflows that integrate with hundreds of applications.",
      icon: <Cloud className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-platform/power-automate",
    },
    {
      title: "Power Pages Websites",
      description:
        "Create secure, business-centric websites with low-code that can interact with data stored in Dataverse.",
      icon: <LayoutDashboard className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-platform/power-pages",
    },
    {
      title: "Dataverse Solutions",
      description:
        "Leverage Dataverse as a scalable and secure data platform for your Power Platform applications.",
      icon: <Database className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-platform/dataverse",
    },
    {
      title: "Power BI Integration",
      description:
        "Seamlessly integrate Power BI with Power Apps and Power Automate to visualize data within your applications and workflows.",
      icon: <Users className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-platform/power-bi",
    },
    {
      title: "Custom Connector Development",
      description:
        "Connect to any data source or API with custom connectors tailored to your specific integration needs.",
      icon: <Code className="h-6 w-6 text-repoz-blue" />,
      link: "/services/power-platform/custom-connectors",
    },
  ];

  const benefits = [
    "Empower citizen developers to build custom solutions.",
    "Increase business agility by rapidly deploying applications and automations.",
    "Improve efficiency by automating manual and repetitive tasks.",
    "Connect disparate systems and data sources seamlessly.",
    "Enhance user experiences with modern and intuitive interfaces.",
    "Drive data-driven decisions by integrating with Power BI.",
  ];

  const tabContent = {
    "custom-apps": {
      title: "Custom Business Apps",
      text:
        "Design and deploy tailored Power Apps solutions to manage sales pipelines, track inventory, and streamline field operations with intuitive mobile-first interfaces.",
      items: [
        "Sales Pipeline Tracker",
        "Inventory Control App",
        "Field Service Mobile App",
        "CRM Enhancement App",
        "Budget Management Tool",
      ],
      imgSrc:
        "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=800&q=60",
      imgAlt: "Custom business app interface",
    },
    "workflow-automation": {
      title: "Workflow Automation",
      text:
        "Implement robust Power Automate flows for invoice approvals, employee onboarding, and real-time notifications, reducing manual work and increasing throughput.",
      items: [
        "Invoice Approval Flow",
        "Employee Onboarding Process",
        "Notification & Alerts System",
        "Document Processing Automation",
        "Scheduled Data Synchronization",
      ],
      imgSrc:
        "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=800&q=60",
      imgAlt: "Automated workflow diagram",
    },
    "portal-development": {
      title: "Customer & Partner Portals",
      text:
        "Build secure and branded portals using Power Pages to allow customers and partners to access data, submit requests, and collaborate in a self-service environment.",
      items: [
        "Customer Self-Service Portal",
        "Partner Relationship Management Portal",
        "Community Engagement Platform",
        "Knowledge Base Integration",
        "Secure Document Sharing",
      ],
      imgSrc:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
      imgAlt: "Customer portal interface",
    },
    "data-analytics": {
      title: "Integrated Data Analytics",
      text:
        "Combine data from Dataverse, SharePoint, and external sources into interactive Power BI dashboards embedded within your apps for real-time insights.",
      items: [
        "Sales Performance Dashboard",
        "Customer Engagement Analytics",
        "Operational Efficiency Reports",
        "Executive Summary Reports",
        "Predictive Trend Analysis",
      ],
      imgSrc:
        "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=800&q=60",
      imgAlt: "Data analytics dashboard",
    },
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
                Power Platform Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock innovation and efficiency with the{" "}
                <span className="text-blue-600">Microsoft</span> Power Platform
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our expert Power Platform services enable your organization to
                build custom solutions, automate workflows, and connect data for
                enhanced productivity and growth.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                >
                  <Link to="/contact">Schedule a Free Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link to="/services/power-bi/gallery">
                    View Power BI Gallery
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Our Power Platform services
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We provide a wide range of Power Platform services to help you
                leverage its full potential.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Featured Power Platform solutions
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover how the Power Platform solves key business challenges.
              </p>
            </div>

            <Tabs defaultValue="custom-apps" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.keys(tabContent).map((key) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white"
                  >
                    {tabContent[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.entries(tabContent).map(([key, data]) => (
                <TabsContent key={key} value={key}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card rounded-xl overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">
                          {data.title}
                        </h3>
                        <p className="text-gray-600 mb-6">{data.text}</p>
                        <ul className="space-y-3 mb-6">
                          {data.items.map((itm, i) => (
                            <li
                              key={i}
                              className="flex items-start"
                            >
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                              <span className="text-gray-700">{itm}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                        <img
                          src={data.imgSrc}
                          alt={data.imgAlt}
                          className="rounded-lg w-full h-64 object-cover shadow"
                        />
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
                  Why choose our Power Platform services?
                </h2>
                <div className="space-y-4">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                      <p className="text-gray-600">{b}</p>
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
                    src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=60"
                    alt="Team collaborating on digital interface"
                    className="rounded-lg w-full object-cover h-64 shadow transition transform-transition hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    Ready to transform your business with the Power Platform?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Our Power Platform experts are ready to help you build
                    innovative solutions and streamline your operations.
                  </p>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                  >
                    <Link to="/contact">Schedule a Free Consultation</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Our Approach
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a proven methodology to ensure successful Power
                Platform implementations and deliver impactful results.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Requirements Gathering",
                  description:
                    "We collaborate with you to understand your specific business needs, objectives, and desired outcomes for your Power Platform solutions.",
                },
                {
                  step: "Solution Design & Planning",
                  description:
                    "Our experts design scalable and efficient Power Platform solutions tailored to your requirements, including application architecture and workflow design.",
                },
                {
                  step: "Development & Implementation",
                  description:
                    "We build and implement your Power Apps, Power Automate workflows, and Power Pages sites, ensuring seamless integration with your existing systems.",
                },
                {
                  step: "Testing & Quality Assurance",
                  description:
                    "We conduct rigorous testing to ensure the reliability, performance, and security of your Power Platform solutions.",
                },
                {
                  step: "Deployment & Training",
                  description:
                    "We deploy your solutions to your environment and provide comprehensive training to your team to ensure successful adoption.",
                },
                {
                  step: "Support & Maintenance",
                  description:
                    "We offer ongoing support and maintenance services to keep your Power Platform solutions running smoothly and to address any future needs.",
                },
              ].map((phase, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-repoz-blue text-white flex items-center justify-center font-medium">
                      {idx + 1}
                    </div>
                    {idx < 5 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-repoz-blue bg-opacity-30 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="glass-card rounded-xl p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">
                      {phase.step}
                    </h3>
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
              <h2 className="text-3xl font-bold mb-6">
                Ready to transform your business with the Power Platform?
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Power Platform experts to explore how we can
                help you build innovative solutions and drive efficiency.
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
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
    </div>
  );
};

export default PowerPlatform;
