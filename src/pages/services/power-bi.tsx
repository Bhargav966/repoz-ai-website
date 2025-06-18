import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PowerBI = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    { title: "Power Platform", description: "Build powerful end-to-end business solutions by connecting Power BI, Power Apps, Power Automate, and Power Pages.", icon: <BarChart3 className="h-6 w-6 text-repoz-blue" />, link: "/services/power-bi/platform" },
    { title: "Fabric Migration", description: "Migrate your existing Power BI infrastructure to Microsoft Fabric for a unified analytics experience.", icon: <TrendingUp className="h-6 w-6 text-repoz-blue" />, link: "/services/power-bi/fabric-migration" },
    { title: "Implementation", description: "Expert implementation services to set up and configure your Power BI environment according to best practices.", icon: <LineChart className="h-6 w-6 text-repoz-blue" />, link: "/services/power-bi/implementation" },
    { title: "Consulting", description: "Get expert advice on your Power BI strategy, architecture, governance, and adoption.", icon: <PieChart className="h-6 w-6 text-repoz-blue" />, link: "/services/power-bi/consulting" },
    { title: "Custom Dashboard Development", description: "Tailored Power BI dashboard development to visualize your key business metrics and insights.", icon: <BarChart3 className="h-6 w-6 text-repoz-blue" />, link: "/services/power-bi/development" },
    { title: "Power BI Gallery", description: "Explore our portfolio of innovative Power BI solutions and dashboard examples.", icon: <ArrowRight className="h-6 w-6 text-repoz-blue" />, link: "/services/power-bi/gallery" },
  ];

  const benefits = [
    "Unlock data-driven insights for better decision-making",
    "Improve data visualization and understanding across your organization",
    "Enhance collaboration and data sharing with interactive dashboards",
    "Scale your analytics capabilities with a robust and flexible platform",
    "Reduce reporting time and improve efficiency",
    "Integrate data from various sources for a holistic view of your business",
  ];

  const solutionTabs = {
    sales: {
      title: "Sales Analytics",
      description: "Track sales performance, identify top products and regions, and understand customer behavior.",
      points: ["Revenue by Region", "Top-Selling Products", "Customer Segmentation", "Sales Growth Trends", "Pipeline Conversion Rates"],
      imgSrc: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=60",
      imgAlt: "Sales dashboard showing charts",
      icon: <BarChart3 className="h-20 w-20 text-repoz-blue opacity-70" />,
    },
    marketing: {
      title: "Marketing Performance",
      description: "Analyze campaign effectiveness, track lead generation, and measure ROI across channels.",
      points: ["Campaign ROI", "Lead Acquisition Cost", "Channel Attribution", "Engagement Metrics", "Conversion Funnels"],
      imgSrc: "https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      imgAlt: "Marketing charts and graphs",
      icon: <PieChart className="h-20 w-20 text-repoz-blue opacity-70" />,
    },
    operations: {
      title: "Operational Efficiency",
      description: "Monitor key operational metrics, identify bottlenecks, and optimize processes for efficiency.",
      points: ["Process Cycle Time", "Resource Utilization", "Inventory Turnover", "Downtime Analysis", "Throughput Rates"],
      imgSrc: "https://claroty.com/img/asset/YXNzZXRzL2hlYWx0aGNhcmUtb2UuanBn/healthcare-oe.jpg?fm=webp&fit=crop&w=800&h=450&s=31ba3675b2dd5a11d62dca40251b9c03",
      imgAlt: "Operational dashboard visualization",
      icon: <TrendingUp className="h-20 w-20 text-repoz-blue opacity-70" />,
    },
    finance: {
      title: "Financial Reporting",
      description: "Generate comprehensive financial reports, track indicators, and gain insights into profitability.",
      points: ["Profit & Loss Statements", "Cash Flow Forecasts", "Budget vs Actual", "Expense Breakdown", "Financial Ratios"],
      imgSrc: "https://img-c.udemycdn.com/course/750x422/1782398_2fa6_3.jpg",
      imgAlt: "Financial report dashboard",
      icon: <LineChart className="h-20 w-20 text-repoz-blue opacity-70" />,
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container text-center">
            <motion.span {...fadeIn} className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4">
              Power BI Services
            </motion.span>
            <motion.h1 {...fadeIn} transition={{ delay: 0.1 }} className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6">
              Transform your data into actionable insights with <span className="text-blue-600">Power BI</span>
            </motion.h1>
            <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="text-xl text-gray-600 mb-8">
              Our expert Power BI services empower your organization to visualize data, gain valuable insights, and drive business growth.
            </motion.p>
            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-lg rounded-full px-6 py-3">
                <Link to="/contact">Schedule a Free Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue rounded-full px-6 py-3">
                <Link to="/services/power-bi/gallery">View Power BI Gallery<ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Power BI Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive suite of Power BI services to help you at every stage of your data journey.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((svc, i) => (
                <motion.div key={i} initial={fadeIn.initial} animate={fadeIn.animate} transition={{ delay: i * 0.1 }} className="glass-card rounded-xl p-8 hover:shadow-md">
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">{svc.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{svc.title}</h3>
                  <p className="text-gray-600 mb-6">{svc.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions (Tabs) */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Featured Power BI Solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our impactful solutions tailored to your business needs.
              </p>
            </div>
            <Tabs defaultValue="sales" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.entries(solutionTabs).map(([key, cfg]) => (
                  <TabsTrigger key={key} value={key} className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">
                    {cfg.title}
                  </TabsTrigger>
                ))}
              </TabsList>
              {Object.entries(solutionTabs).map(([key, cfg]) => (
                <TabsContent key={key} value={key}>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card rounded-xl overflow-hidden">
                    <div className="grid md:grid-cols-2">
                      <div className="p-8">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">{cfg.title}</h3>
                        <p className="text-gray-600 mb-6">{cfg.description}</p>
                        <ul className="space-y-3 mb-6">
                          {cfg.points.map((pt, idx) => (
                            <li key={idx} className="flex items-start"><CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" /><span className="text-gray-700">{pt}</span></li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-repoz-light-blue flex flex-col items-center justify-center p-5">
                        
                        <img src={cfg.imgSrc} alt={cfg.imgAlt} className="rounded-lg w-full h-64 object-cover shadow " />
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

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
                  Why choose our Power BI services?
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
                    src="https://iqratechnology.com/wp-content/uploads/2024/11/Power-BI-Service.webp"
                    alt="Power BI dashboard"
                    className="rounded-lg w-full object-cover h-64 transform transition-transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to unlock the power of your data with Power BI?</h3>
                  <p className="text-gray-600 mb-4">
                    Our Power BI specialists are here to help you transform your raw data into meaningful and actionable insights.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured methodology to ensure successful Power BI implementations and deliver tangible results.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Planning",
                  description: "We start by understanding your business objectives, data sources, and reporting requirements to create a tailored plan.",
                },
                {
                  step: "Data Modeling & Preparation",
                  description: "Our experts design efficient data models and prepare your data for optimal performance in Power BI.",
                },
                {
                  step: "Dashboard Development",
                  description: "We develop visually appealing and interactive dashboards that provide clear and actionable insights.",
                },
                {
                  step: "Deployment & Training",
                  description: "We ensure a smooth deployment of your Power BI solution and provide comprehensive training to your team.",
                },
                {
                  step: "Ongoing Support & Optimization",
                  description: "We offer continuous support and optimization services to help you maximize the value of your Power BI investment.",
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
                    {index < 4 && (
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
              <h2 className="text-3xl font-bold mb-6">Ready to elevate your Business Intelligence with Power BI?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Power BI experts to discuss your specific needs and discover how we can help you achieve your data goals.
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

export default PowerBI;
