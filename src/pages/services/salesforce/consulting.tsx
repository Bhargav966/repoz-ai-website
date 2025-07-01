import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Lightbulb, Puzzle, Settings, Rocket } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tabData = {
  strategy: {
    title: "Strategy & Roadmap",
    description: "Define a clear Salesforce Consulting vision: align business goals with Salesforce Consulting capabilities to drive growth.",
    points: [
      "Business needs assessment & gap analysis.",
      "Solution design & architecture blueprint.",
      "Roadmap with phased milestones.",
      "Stakeholder alignment workshops.",
      "Change management planning.",
    ],
    image: "https://d3an9kf42ylj3p.cloudfront.net/uploads/2022/10/kf_devadatastrategyroadmap.jpg",
    alt: "Team planning strategy roadmap"
  },
  implementation: {
    title: "Implementation & Configuration",
    description: "Deliver a robust Salesforce Consulting setup: customize objects, automation, and UI for optimal user adoption.",
    points: [
      "Custom object & field creation.",
      "Process builder & Flow automation.",
      "Dynamic page layouts & Lightning components.",
      "Security & access control setup.",
      "Release management & CI/CD pipelines.",
    ],
    image: "https://www.hydeparksolutions.com/wp-content/uploads/2024/11/shutterstock_734184223-scaled.jpg",
    alt: "Developer configuring Salesforce Consulting"
  },
  integration: {
    title: "Integration & Migration",
    description: "Connect Salesforce Consulting seamlessly: ensure data integrity through ETL, APIs, and third-party tool integrations.",
    points: [
      "API-led integrations (REST, SOAP).",
      "Data mapping & ETL migrations.",
      "Middleware and third-party connectors.",
      "Legacy system deprecation planning.",
      "Data validation & reconciliation.",
    ],
    image: "https://static.vecteezy.com/system/resources/thumbnails/005/355/596/small/data-integration-business-internet-technology-concept-mixed-media-photo.jpg",
    alt: "Integration of systems diagram"
  },
  optimization: {
    title: "Optimization & Support",
    description: "Maximize ROI: monitor performance, refine processes, and adopt new Salesforce Consulting innovations continuously.",
    points: [
      "Performance audits & tuning.",
      "User adoption analytics.",
      "Release of new Salesforce Consulting features.",
      "Ongoing admin & developer support.",
      "Training & documentation updates.",
    ],
    image: "https://www.eginnovations.com/blog/wp-content/uploads/2019/02/free-citrix-optimizer-tools.jpg",
    alt: "Dashboard showing optimization metrics"
  }
};

const benefits = [
  "Gain expert guidance on Salesforce Consulting strategy and execution.",
  "Ensure seamless integration with your tech stack.",
  "Accelerate user adoption with tailored training.",
  "Leverage best practices and proven methodologies.",
  "Stay current with Salesforce Consulting innovations.",
  "Maximize your Salesforce Consulting ROI.",
];

const SalesforceConsulting = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);
  const fadeIn = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        {/* Hero */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container text-center">
            <motion.span {...fadeIn} className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4">
              Salesforce Consulting Services
            </motion.span>
            <motion.h1 {...fadeIn} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-repoz-soft-black mb-6">
              Transform your business with expert Salesforce Consulting
            </motion.h1>
            <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="text-xl text-gray-600 mb-8">
              Our certified consultants provide strategic guidance and hands-on expertise to maximize your Salesforce Consulting investment.
            </motion.p>
            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white rounded-full px-6 py-3">
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue rounded-full px-6 py-3">
                <Link to="/contact">
                  Learn More<ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Tabs */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Consulting Focus Areas</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Tailored services covering strategy, implementation, integration, and optimization.
              </p>
            </div>
            <Tabs defaultValue="strategy" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.keys(tabData).map(key => (
                  <TabsTrigger key={key} value={key} className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white">
                    {tabData[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>
              {Object.entries(tabData).map(([key, { title, description, points, image, alt }]) => (
                <TabsContent key={key} value={key}>
                  <motion.div {...fadeIn} transition={{ duration: 0.5 }} className="glass-card rounded-xl overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-10">
                        <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">{title}</h3>
                        <p className="text-gray-600 mb-6">{description}</p>
                        <ul className="space-y-3 mb-6 list-disc list-inside">
                          {points.map((p, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle2 className="h-5 w-5 text-repoz-blue mr-3" />
                              <span className="text-gray-700">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-repoz-light-blue flex items-center justify-center p-8">
                        <img src={image} alt={alt} className="rounded-lg w-full h-64 object-cover shadow-sm hover:scale-105 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-white">
          <div className="main-container max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <span className="inline-block bg-repoz-light-blue text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4">Benefits</span>
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-6">Why Partner With Us?</h2>
              <div className="space-y-4">
                {benefits.map((b, i) => (
                  <div key={i} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-repoz-blue mr-3" />
                    <p className="text-gray-600">{b}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="glass-card p-8 rounded-xl">
              <img src="https://plumlogix.com/wp-content/uploads/2025/04/What-Does-a-Salesforce-Consultant-Do-Roles-Benefits-Costs-Explained.png" alt="Consulting expertise" className="rounded-lg w-full h-64 object-cover shadow-lg mb-6 hover:scale-105 transition-transform" />
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Ready to Elevate Your Salesforce Consulting Experience?</h3>
                <p className="text-gray-600 mb-4">Schedule a session with our experts to discuss your needs and next steps.</p>
                <Button size="lg" className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] text-white rounded-full px-6 py-3">
                  <Link to="/contact">Book a Session</Link>
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Salesforce Consulting engagement process</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured and collaborative approach to ensure successful Salesforce Consulting engagements and deliver measurable results.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Discovery & Assessment",
                  description: "We start by understanding your business goals, challenges, and current Salesforce Consulting environment to define the scope of the engagement.",
                },
                {
                  step: "Solution Design & Planning",
                  description: "Based on the assessment, we design a tailored Salesforce Consulting solution and develop a detailed project plan with clear milestones and timelines.",
                },
                {
                  step: "Implementation & Configuration",
                  description: "Our consultants configure and customize your Salesforce Consulting platform, ensuring it aligns perfectly with your business processes and requirements.",
                },
                {
                  step: "Integration & Data Migration",
                  description: "We seamlessly integrate Salesforce Consulting with your other systems and securely migrate your data, ensuring data accuracy and consistency.",
                },
                {
                  step: "Testing & Quality Assurance",
                  description: "We conduct rigorous testing to ensure the solution is robust, performs optimally, and meets all your requirements.",
                },
                {
                  step: "Deployment & Training",
                  description: "We deploy the solution to your production environment and provide comprehensive training to your team to ensure successful adoption.",
                },
                {
                  step: "Ongoing Support & Optimization",
                  description: "We offer continuous support and optimization services to help you maximize your investment in Salesforce Consulting and adapt to future needs.",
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
                    {index < 6 && (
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
              <h2 className="text-3xl font-bold mb-6">Ready to elevate your business with Salesforce Consulting?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our expert Salesforce consultants to discuss your specific challenges and discover how we can help you achieve your business objectives.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Consulting Session</Link>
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

export default SalesforceConsulting;
