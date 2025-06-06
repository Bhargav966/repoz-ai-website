import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, PlusCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ChatModal from "@/context/ChatModal";

const BiDataEngineering = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const agents = [
    {
      id: 1,
      name: "Tableau Data Advisor",
      description:
        "Suggests improvements for Tableau dashboards based on text/pasted layout descriptions (e.g., performance tips, UX suggestions)..",
      category: "BI",
      icon: "📊",
    },
    {
      id: 2,
      name: "SQL Query Optimizer",
      description:
        "Takes user's SQL queries and suggests performance improvements using indexing tips, joins optimization, etc.",
      category: "Data Engineering Agents",
      icon: "⚡",
    },
    {
      id: 3,
      name: "ETL Pipeline Designer",
      description:
        "Based on a user's natural language description of source and target, outlines ETL steps in pseudocode or SQL.",
      category: "Data Engineering Agents",
      icon: "🔄",
    },
    {
      id: 4,
      name: "Power BI Assistant",
      description:
        "Helps write DAX queries, optimize visuals, or debug Power BI formulas based on user input.",
      category: "BI",
      icon: "📈",
    },
    {
      id: 5,
      name: "Data Quality Guide",
      description:
        "Suggests common data validation checks or rules to implement in a pipeline based on described data types.",
      category: "Data Engineering Agents",
      icon: "✅",
    },
    {
      id: 6,
      name: "Natural Language to BI Query",
      description:
        "Translates English questions into SQL or DAX queries, based on a described schema or BI tool.",
      category: "BI",
      icon: "💬",
    },
    {
      id: 7,
      name: "BI Report Scheduler (Recommender)",
      description:
        "Suggests intelligent scheduling strategies or priority rules for report delivery based on described use cases.",
      category: "BI",
      icon: "📅",
    },
    {
      id: 8,
      name: "Data Lineage Explainer",
      description:
        "Helps users trace data origin and transformations conceptually, based on their described system or process.",
      category: "Data Engineering Agents",
      icon: "🔗",
    },
    {
      id: 9,
      name: "Anomaly Detection Guide",
      description:
        "Recommends general statistical techniques (e.g., z-score, IQR) for identifying anomalies in user-described data.",
      category: "Data Engineering Agents",
      icon: "🚨",
    },
    {
      id: 10,
      name: "Data Storyteller",
      description:
        "Takes pasted summary or chart data and generates easy-to-understand narratives, summaries, or insights.",
      category: "BI",
      icon: "📚",
    },
    {
      id: 11,
      name: "Data Modeling Assistant",
      description:
        "Helps normalize schema, recommend data models (star/snowflake), or suggest relationships based on table examples.",
      category: "Data Engineering Agents",
      icon: "🏗️",
    },
    {
      id: 12,
      name: " Data Transformation Wizard",
      description:
        "Guides users on how to transform raw data into clean, analysis-ready tables using SQL, Python, or logic.",
      category: "Data Engineering Agents",
      icon: "🛠️",
    },
  ];

  // Filter logic remains the same
  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const categories = [...new Set(agents.map((agent) => agent.category))];

  const handleCardClick = (agentId: number) => {
    if (agentId === 1) {
      setIsChatModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-8xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                BI &amp; Data Engineering Suite
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
              >
                Innovative <span className="text-blue-500">BI &amp; Data Engineering</span> solutions for every data challenge
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Explore our comprehensive suite of solutions designed to elevate your business intelligence and streamline your data engineering processes.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Button
                  onClick={() => setIsMeetingFormOpen(true)}
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3"
                >
                  <Bot className="mr-2 h-5 w-5" />
                  Get BI &amp; Data Engineering Recommendations
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link to="/Contact">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Request Custom Solution
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Agent Catalog Section */}
        <section className="py-16">
          <div className="main-container">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-repoz-soft-black mb-2">Agent Catalog</h2>
                <p className="text-lg text-gray-600">
                  Browse our complete collection of specialized AI agents
                </p>
              </div>
              <div className="w-full md:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Search agents by name, category, or functionality..."
                    className="pl-10 pr-4 py-2 w-full md:w-80 border-gray-300"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Button
                variant={searchQuery === "" ? "default" : "outline"}
                size="sm"
                className={searchQuery === "" ? "bg-repoz-blue" : "border-repoz-blue text-repoz-blue"}
                onClick={() => setSearchQuery("")}
              >
                All Agents
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={searchQuery === category ? "default" : "outline"}
                  size="sm"
                  className={searchQuery === category ? "bg-repoz-blue" : "border-gray-300"}
                  onClick={() => setSearchQuery(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Agent Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAgents.map((agent, index) => (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card rounded-xl p-6 transition-all duration-300 hover:shadow-medium group cursor-pointer"
                  onClick={() => handleCardClick(agent.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{agent.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-repoz-soft-black">{agent.name}</h3>
                        <span className="bg-repoz-light-blue text-repoz-blue text-xs px-2 py-1 rounded-full">
                          {agent.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{agent.description}</p>
                      <Link
                        to="/Contact"
                        className="inline-flex items-center text-repoz-blue text-sm hover:underline font-medium transform transition-transform duration-300 group-hover:translate-x-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Learn More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredAgents.length === 0 && (
              <div className="text-center py-10">
                <p className="text-gray-600">
                  No agents found matching "{searchQuery}". Try a different search term or browse all agents.
                </p>
                <Button
                  variant="outline"
                  className="mt-4 border-repoz-blue text-repoz-blue"
                  onClick={() => setSearchQuery("")}
                >
                  View All Agents
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                How our BI &amp; Data Engineering solutions Work
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From selection to deployment, our solutions are designed to integrate seamlessly with your existing workflows.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {[
                {
                  title: "Select the Right Solution",
                  description:
                    "Browse our catalog or consult with our experts to find the solution that best fits your specific business needs.",
                },
                {
                  title: "Customize &amp; Configure",
                  description:
                    "Adapt the solution's parameters and behavior to align perfectly with your business processes and data environment.",
                },
                {
                  title: "Connect Your Data",
                  description:
                    "Easily integrate with your existing data sources, BI tools, and business applications through our secure connectors.",
                },
                {
                  title: "Deploy &amp; Monitor",
                  description:
                    "Deploy your solution in minutes and monitor its performance through our intuitive dashboard.",
                },
              ].map((step, index) => (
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
                    {index < 3 && (
                      <div className="absolute left-4 top-8 w-0.5 h-16 bg-repoz-blue bg-opacity-30 -translate-x-1/2"></div>
                    )}
                  </div>
                  <div className="glass-card rounded-xl p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-2 text-repoz-soft-black">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">
                Why choose Our BI &amp; Data Engineering solutions
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our specialized solutions deliver immediate value while being easy to deploy and maintain.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Specialized Expertise",
                  description:
                    "Each solution is built with deep domain knowledge for specific tasks, outperforming generic alternatives.",
                  icon: "🧠",
                },
                {
                  title: "Rapid Deployment",
                  description:
                    "Get up and running in days, not months, with pre-built solutions designed for quick integration.",
                  icon: "⚡",
                },
                {
                  title: "Continuous Innovation",
                  description:
                    "Our solutions evolve over time, adapting to your data patterns and business context.",
                  icon: "📈",
                },
                {
                  title: "Enterprise Security",
                  description:
                    "Enterprise-grade security and compliance features to protect your sensitive data.",
                  icon: "🔒",
                },
                {
                  title: "Seamless Integration",
                  description:
                    "Easily connect with your existing tools and platforms through our extensive API library.",
                  icon: "🔌",
                },
                {
                  title: "Measurable ROI",
                  description:
                    "Clear performance metrics to track the value and impact of each deployment.",
                  icon: "💰",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-6 text-center transition-all duration-300 hover:shadow-medium"
                >
                  <div className="text-4xl mb-4 mx-auto">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-repoz-soft-black">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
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
                Ready to transform your BI &amp; Data Engineering operations?
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Schedule a consultation to discover which BI &amp; Data Engineering solutions are right for your organization's unique challenges.
              </p>
              <Button
                onClick={() => setIsMeetingFormOpen(true)}
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Bot className="mr-2 h-5 w-5" />
                Get Started with Our Solutions
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Put both modals here, before the footer */}
      <MeetingForm
        isOpen={isMeetingFormOpen}
        onClose={() => setIsMeetingFormOpen(false)}
      />
      <ChatModal
        isOpen={isChatModalOpen}
        onClose={() => setIsChatModalOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default BiDataEngineering;
