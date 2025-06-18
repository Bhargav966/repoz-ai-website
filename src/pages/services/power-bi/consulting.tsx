import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ChevronRight, Users, Brain, Lightbulb, ChartBar, Puzzle, Handshake } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Consulting = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const services = [
    {
      title: "Strategy Consulting",
      description: "Developing clear and actionable strategies to help your business achieve its long-term goals.",
      icon: <Brain className="h-6 w-6 text-repoz-blue" />,
      link: "/services/consulting/strategy",
    },
    {
      title: "Technology Consulting",
      description: "Providing expert guidance on technology solutions to optimize your operations and drive innovation.",
      icon: <Lightbulb className="h-6 w-6 text-repoz-blue" />,
      link: "/services/consulting/technology",
    },
    {
      title: "Business Process Consulting",
      description: "Analyzing and improving your business processes to enhance efficiency and reduce costs.",
      icon: <ChartBar className="h-6 w-6 text-repoz-blue" />,
      link: "/services/consulting/process",
    },
    {
      title: "Transformation Consulting",
      description: "Guiding your organization through significant changes and helping you adapt to evolving market demands.",
      icon: <Puzzle className="h-6 w-6 text-repoz-blue" />,
      link: "/services/consulting/transformation",
    },
    {
      title: "Change Management Consulting",
      description: "Supporting your team through transitions and ensuring smooth adoption of new initiatives.",
      icon: <Users className="h-6 w-6 text-repoz-blue" />,
      link: "/services/consulting/change-management",
    },
    {
      title: "Expert Advisory Services",
      description: "Providing specialized knowledge and insights to address your unique business challenges.",
      icon: <Handshake className="h-6 w-6 text-repoz-blue" />,
      link: "/services/consulting/advisory",
    },
  ];

  const benefits = [
    "Gain clarity and direction for your business.",
    "Leverage expert knowledge and insights.",
    "Identify opportunities for growth and improvement.",
    "Solve complex challenges effectively.",
    "Improve efficiency and reduce costs.",
    "Drive innovation and stay ahead of the competition.",
  ];


  const tabPoints = {
    insights: {
      points: [
        "Data-Driven Recommendations",
        "Predictive Modeling Insights",
        "Competitive Market Analysis",
        "Performance Metrics & KPIs",
        "Advanced Data Visualization",
      ],
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    },
    expertise: {
      points: [
        "Sector-Specific Knowledge",
        "Regulatory Compliance Guidance",
        "Best Practices Implementation",
        "Benchmarking & Competitive Analysis",
        "Technical Proficiency",
      ],
      imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=300&fit=crop",
    },
    customized: {
      points: [
        "Tailored Strategy Development",
        "Personalized Roadmaps",
        "Flexible Engagement Models",
        "Collaborative Workshops",
        "Custom KPI Frameworks",
      ],
      imageUrl: "https://www.shutterstock.com/image-photo/concept-customization-business-product-businessman-600nw-2141137679.jpg",
    },
    results: {
      points: [
        "Measurable Outcome Tracking",
        "ROI Analysis & Reporting",
        "Continuous Improvement Planning",
        "Success Metrics Definition",
        "Impact Assessment",
      ],
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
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
                Consulting Services
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
              >
                Unlock your <span className="text-blue-600">Business</span> potential with expert Consulting
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Our experienced consultants provide strategic insights and practical solutions to help your organization thrive in today's dynamic environment.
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
                  <Link  to="/services/power-bi/gallery">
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our core Consulting services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer a diverse range of consulting services tailored to meet your specific business needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-8 transition-all duration-300 hover:shadow-medium group"
                >
                  <div className="mb-4 p-2 bg-repoz-light-blue inline-block rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <Button
                    asChild
                    variant="outline"
                    className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 group-hover:translate-x-1"
                  >
                    
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Benefits of partnering with our Consulting team</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the advantages of working with our experienced consultants to achieve your business objectives.
              </p>
            </div>

            <Tabs defaultValue="insights" className="w-full">
              <TabsList className="flex justify-center mb-8">
                <TabsTrigger value="insights" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Actionable Insights</TabsTrigger>
                <TabsTrigger value="expertise" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Industry Expertise</TabsTrigger>
                <TabsTrigger value="customized" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Customized Solutions</TabsTrigger>
                <TabsTrigger value="results" className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">Measurable Results</TabsTrigger>
              </TabsList>

              {Object.entries(tabPoints).map(([key, points]) => (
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
                          Gain {key.charAt(0).toUpperCase() + key.slice(1)} with our consulting services
                        </h3>
                        <p className="text-gray-600 mb-6">
                          {key === "insights" && "We provide robust data analysis and strategic insights to guide your decisions."}
                          {key === "expertise" && "Our consultants bring unparalleled industry knowledge and proven methodologies."}
                          {key === "customized" && "We tailor every solution to align perfectly with your unique business challenges."}
                          {key === "results" && "We focus on outcomes that generate measurable value for your organization."}
                        </p>
                        <div className="space-y-3 mb-6">
                          {points.points.map((feature, index) => (
                            <div key={index} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                        <div className="w-full h-64 bg-white rounded-lg shadow-sm flex items-center justify-center">
                          <img
                          src={points.imageUrl}
                          alt={`${key} illustration`}
                          className="object-cover w-full h-full rounded-lg"
                          />
                        </div>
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
                  Why partner with us for your Consulting needs?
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
                    src="https://www.etelligens.com/wp-content/uploads/2024/03/power-bi-dashboards.webp"
                    alt="Consulting session"
                    className="rounded-lg w-full object-cover h-64 shadow-lg transition-transform transform hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to elevate your business with expert Consulting?</h3>
                  <p className="text-gray-600 mb-4">
                    Our team of experienced consultants is dedicated to helping you achieve your strategic objectives and drive sustainable growth.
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
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Consulting approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a collaborative and results-oriented approach to deliver exceptional consulting services.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Understand Your Needs",
                  description: "We start by listening to your challenges and goals to gain a deep understanding of your specific requirements.",
                },
                {
                  step: "Analyze & Assess",
                  description: "Our team conducts a thorough analysis of your current situation and identifies key areas for improvement.",
                },
                {
                  step: "Develop Solutions",
                  description: "Based on our findings, we develop customized strategies and solutions tailored to your unique needs.",
                },
                {
                  step: "Implement & Guide",
                  description: "We work closely with your team to implement the recommended solutions and provide ongoing guidance.",
                },
                {
                  step: "Measure & Evaluate",
                  description: "We track progress and measure the impact of our consulting services to ensure you achieve your desired outcomes.",
                },
                {
                  step: "Sustain & Optimize",
                  description: "We provide ongoing support and optimization to help you maintain and build upon your success.",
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
              <h2 className="text-3xl font-bold mb-6">Ready to discuss your Consulting needs?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our experienced consultants to explore how we can help your business reach its full potential.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consultation</Link>
                <ArrowRight className="ml-2 h-5 w-5" />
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

export default Consulting;