import { Package, BarChart, Code, Activity } from "lucide-react";
import { motion } from "framer-motion";

const ProductsSection = () => {
  const products = [
    {
      id: 'meta insight',
      title: 'Meta Insight',
      description: 'Get complete analysis of your source platform that is in scope of migration, with detailed reports on complexity, compatibility, and conversion estimates.',
      icon: <Package className="h-6 w-6" />,
      features: [
        'Deep inspection of BI assets',
        'Compatibility analysis',
        'Detailed migration roadmap',
        'Complexity scoring'
      ],
      image: '/analyzer.png', 
      color: 'from-blue-500 to-indigo-900',
      href:'/try-for-free'
    },
    {
      id: 'report estimator',
      title: 'Report Estimator',
      description: 'Quickly get an estimate on source files from Cognos Package, Business Objects Universe, SSRS RDL, Microstrategy, or Tableau workbooks.',
      icon: <BarChart className="h-6 w-6" />,
      features: [
        'Instant migration cost estimates',
        'One-click assessment',
        'Multi-platform source support',
        'Detailed breakdown by component'
      ],
      image: '/estimator.png', 
      color: 'from-blue-500 to-indigo-900',
      href:'/try-for-free'
    },
    {
      id: 'viz agent',
      title: 'Viz Agent',
      description: 'AI-powered assistant that helps you create stunning reports and visualizations based on your Excel and CSV file uploads through simple prompts.',
      icon: <Code className="h-6 w-6" />,
      features: [
        'Drag-and-drop data upload',
        'Natural language report creation',
        'AI-optimized visualizations',
        'Multi-platform output (Power BI, Tableau, Looker)'
      ],
      image: '/powerbi-agent.png', 
      color: 'from-blue-500 to-indigo-900',
      href:'/try-for-free'
    }
    
  ];

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-white to-migrator-gray/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="bg-migrator-accent/10 text-migrator-blue text-sm font-medium px-4 py-1.5 rounded-full">Our Products</span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-migrator-darkGray font-display">
              AI-Powered BI migration suite
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Leverage the power of artificial intelligence to streamline your business intelligence migration journey with our comprehensive suite of tools.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-soft hover:shadow-medium transition-all duration-300 hover:border-migrator-accent/30">
                <div className={`relative p-6  bg-gradient-to-r from-[#007BFF] to-[#66B2FF] text-white`}>
                  <div className="absolute right-4 top-4 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center transition transform-transition hover:scale-125">
                    {product.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{product.title}</h3>
                  <span className="text-xs text-white/70">{product.id}</span> {/* Displaying the ID here */}
                  <p className="text-white/90 text-sm mt-2">{product.description}</p>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-migrator-darkGray mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Activity className="h-4 w-4 text-migrator-blue mt-0.5 shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4">
                    <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-fit object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-gray-100">
                  <a 
                    target="_blank"
                    href={product.href}
                    className="w-full inline-flex justify-center items-center gap-2 text-sm font-medium text-migrator-blue hover:text-migrator-darkGray transition-colors"
                  >
                    Learn more about {product.title}
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;