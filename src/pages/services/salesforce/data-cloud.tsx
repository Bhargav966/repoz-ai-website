import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tabData = {
  unification: {
    title: "Data Unification",
    description:
      "Connect and ingest customer data from CRM, web, mobile, and third‑party systems into a single source of truth.",
    points: [
      "Integrate data from any REST, SOAP, or event‑based source.",
      "Batch and streaming ingestion for real‑time data sync.",
      "Schema mapping and transformations on the fly.",
      "Automated data validation and error handling.",
      "Easy connectors for popular marketing and analytics platforms.",
    ],
    image: "https://www.reltio.com/wp-content/uploads/2023/09/iStock-822081298.jpg",
    alt: "Diagram of unified data sources",
  },
  identity: {
    title: "Identity Resolution",
    description:
      "Resolve disparate identifiers across systems to build a trusted, unified customer identity profile.",
    points: [
      "Deterministic matching using unique IDs (email, phone).",
      "Probabilistic matching with AI‑driven algorithms.",
      "Golden Record creation for a single customer view.",
      "Custom matching rules based on business logic.",
      "Continuous profile enrichment and deduplication.",
    ],
    image: "https://content.presspage.com/uploads/1104/8295bfd0-5437-42ed-9e00-2f55bfb05236/1920_stock-photo-businessman-with-financial-symbols-coming-257122507.jpg?10000",
    alt: "Identity resolution illustrated for profiles",
  },
  segmentation: {
    title: "Advanced Segmentation",
    description:
      "Create precise audience segments using unified data and behavioral insights for targeted campaigns.",
    points: [
      "Attribute‑based filters (demographics, purchase history).",
      "Behavioral triggers (page views, email opens).",
      "Opportunity scoring with AI models.",
      "Lookalike audience generation for expansion.",
      "Cross‑channel publication to email, ads, and mobile.",
    ],
    image: "https://valiancesolutions.com/wp-content/uploads/2024/09/Customer-Segmentation-Data-Science-Perspective-scaled-1.jpg",
    alt: "Customer segmentation dashboard",
  },
  activation: {
    title: "Real‑time Activation",
    description:
      "Push unified customer segments and profiles into Salesforce Consulting clouds and external systems to deliver timely, personalized experiences.",
    points: [
      "API‑based activation to Marketing Cloud and Service Cloud.",
      "Event‑driven triggers for immediate actions.",
      "Personalized content delivery in emails and mobile.",
      "Sync segments to advertising platforms (Social, DSPs).",
      "Monitor activation status and engagement metrics.",
    ],
    image: "https://pimwp.s3-accelerate.amazonaws.com/2021/08/ML.jpg",
    alt: "Real‑time data activation flow",
  },
};

const DataCloud = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const benefits = [
    "Unify customer data from any source into a single view.",
    "Harmonize data with built‑in identity resolution and data quality tools.",
    "Segment audiences with precision for personalized experiences.",
    "Activate data across Salesforce Consulting and other platforms in real‑time.",
    "Gain deeper insights with advanced analytics and AI.",
    "Build a foundation for a true customer 360.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container text-center">
            <motion.span
              {...fadeIn}
              className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
            >
              Salesforce Consulting Data Cloud
            </motion.span>
            <motion.h1
              {...fadeIn}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-bold text-repoz-soft-black mb-6"
            >
              Unlock the power of unified customer data
            </motion.h1>
            <motion.p
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 mb-8"
            >
              Connect, harmonize, and activate data to deliver personalized
              experiences and drive growth.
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
                <Link to="/contact">Schedule a Data Cloud Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
              >
                <Link to="/contact">
                  Learn More About Our Data Cloud Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Key capabilities of Data Cloud
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore powerful features that enable a true customer 360.
              </p>
            </div>

            <Tabs defaultValue="unification" className="w-full">
              <TabsList className="flex justify-center mb-8">
                {Object.keys(tabData).map((key) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="data-[state=active]:bg-repoz-blue data-[state=active]:text-white"
                  >
                    {tabData[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.entries(tabData).map(
                ([key, { title, description, points, image, alt }]) => (
                  <TabsContent key={key} value={key}>
                    <motion.div
                      {...fadeIn}
                      transition={{ duration: 0.5 }}
                      className="glass-card rounded-xl overflow-hidden"
                    >
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className="p-8 md:p-10">
                          <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">
                            {title}
                          </h3>
                          <p className="text-gray-600 mb-6">{description}</p>
                          <ul className="space-y-3 mb-6 list-disc list-inside">
                            {points.map((pt, i) => (
                              <li
                                key={i}
                                className="flex items-start"
                              >
                                <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                                <span className="text-gray-700">{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="h-full flex items-center justify-center p-8 bg-repoz-light-blue">
                          <img
                            src={image}
                            alt={alt}
                            className="rounded-lg w-full h-64 object-cover shadow-sm transition-transform hover:scale-105"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </TabsContent>
                )
              )}
            </Tabs>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="main-container max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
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
                Why implement Data Cloud?
              </h2>
              <div className="space-y-4">
                {benefits.map((b, idx) => (
                  <div key={idx} className="flex items-start">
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
              <img
                src="https://www.canidium.com/hs-fs/hubfs/The%20Benefits%20of%20Salesforce%20Data%20Cloud.png"
                alt="Benefits of Data Cloud"
                className="rounded-lg w-full h-64 object-cover shadow-lg transition-transform hover:scale-105 mb-6"
              />
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">
                  Ready to harness your customer data?
                </h3>
                <p className="text-gray-600 mb-4">
                  Our certified experts will guide you through every step of
                  your Data Cloud journey.
                </p>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                >
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Methodology */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our Salesforce Consulting Data cloud implementation approach</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We follow a structured approach to ensure successful Salesforce Consulting Data cloud implementations tailored to your unique business needs.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  step: "Data Strategy & Planning",
                  description: "We work with you to define your data strategy, identify key data sources, and establish clear business objectives for Data Cloud.",
                },
                {
                  step: "Data Integration & Unification",
                  description: "Our team connects and integrates your disparate data sources into Data Cloud, ensuring data quality and consistency.",
                },
                {
                  step: "Identity Resolution & Harmonization",
                  description: "We implement robust identity resolution processes to create unified customer profiles and harmonize data for accurate insights.",
                },
                {
                  step: "Segmentation & Insights",
                  description: "We help you define and build advanced audience segments and leverage Data Cloud's analytics capabilities to uncover valuable insights.",
                },
                {
                  step: "Activation & Orchestration",
                  description: "We enable real-time activation of your unified data across various Salesforce Consulting clouds and other platforms to deliver personalized experiences.",
                },
                {
                  step: "Governance & Compliance",
                  description: "We ensure your Data Cloud implementation adheres to data governance policies and compliance regulations.",
                },
                {
                  step: "Training & Support",
                  description: "We provide comprehensive training to your team and offer ongoing support to maximize the value of your Data Cloud investment.",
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

        {/* Salesforce Data Cloud Implementation Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Salesforce Consulting Data cloud implementation services</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our expert team specializes in implementing Salesforce Consulting Data cloud to help you unify your customer data and drive meaningful business outcomes. We provide end-to-end services, from initial consultation to ongoing support.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-2xl font-semibold text-repoz-soft-black mb-4">Our Data cloud implementation process</h3>
                <p className="text-gray-600 mb-6">
                  We follow a proven methodology to ensure a smooth and successful Data cloud implementation:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
                  <li><b>Discovery and Planning:</b> Understanding your business goals, data landscape, and integration requirements.</li>
                  <li><b>Data Integration:</b> Connecting and ingesting data from various sources into Data Cloud.</li>
                  <li><b>Identity Resolution:</b> Implementing matching rules to create unified customer profiles.</li>
                  <li><b>Data Modeling and Harmonization:</b> Structuring and standardizing your data for optimal use.</li>
                  <li><b>Segmentation and Activation:</b> Defining audience segments and activating data across your Salesforce Consulting ecosystem.</li>
                  <li><b>Testing and Validation:</b> Ensuring data accuracy and system functionality.</li>
                  <li><b>Training and Go-Live:</b> Empowering your team to use Data Cloud effectively.</li>
                  <li><b>Ongoing Support and Optimization:</b> Providing continuous support and helping you maximize your Data Cloud investment.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-repoz-soft-black mb-4">Benefits of Data cloud for your business</h3>
                <p className="text-gray-600 mb-6">
                  Implementing Salesforce Consulting Data cloud offers numerous advantages:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
                  <li><b>Unified Customer View:</b> Break down data silos and get a complete understanding of your customers.</li>
                  <li><b>Personalized Experiences:</b> Deliver tailored interactions based on unified customer data.</li>
                  <li><b>Improved Marketing Effectiveness:</b> Target the right audiences with the right message at the right time.</li>
                  <li><b>Enhanced Sales Productivity:</b> Equip your sales team with comprehensive customer insights.</li>
                  <li><b>Better Customer Service:</b> Provide more informed and efficient support.</li>
                  <li><b>Data-Driven Decisions:</b> Gain deeper insights through advanced analytics and AI.</li>
                  <li><b>Scalability and Flexibility:</b> Build a data foundation that can grow with your business.</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 text-center">
              <h3 className="text-2xl font-semibold text-repoz-soft-black mb-4">Our Expertise and Typical Outcomes</h3>
              <p className="text-gray-600 mb-6">
                Our team comprises certified Salesforce Consulting Data cloud experts with a proven track record of successful implementations across various industries. We bring deep technical knowledge and business acumen to every project.
              </p>
              <p className="text-gray-600 mb-6">
                <b>Typical Timeline:</b> While timelines vary based on the complexity and scope of your data landscape, a typical Data cloud implementation can range from 3 to 6 months. This includes the initial planning, data integration, identity resolution, and activation phases.
              </p>
              <p className="text-gray-600 mb-6">
                <b>Typical Outcomes:</b> Our clients typically experience:
              </p>
              <ul className="list-none pl-6 text-gray-600 space-y-2 mb-8">
                <li>A single, unified view of their customer data.</li>
                <li>Improved data quality and accuracy.</li>
                <li>Enhanced customer segmentation and targeting capabilities.</li>
                <li>Real-time data activation across Salesforce Consulting and other platforms.</li>
                <li>Increased efficiency in marketing, sales, and service operations.</li>
                <li>Better insights into customer behavior and preferences.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to unlock a unified view of your customers with data cloud?</h2>
              <p className="text-lg text-blue-100 mb-8">
                Connect with our Salesforce Consulting Data cloud experts to discuss your specific data challenges and discover how we can help you build a true customer 360.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Book a Data Cloud Consultation</Link>
                <Link to="/contact"><ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MeetingForm
        isOpen={isMeetingFormOpen}
        onClose={() => setIsMeetingFormOpen(false)}
      />
    </div>
  );
};

export default DataCloud;
