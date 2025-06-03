import { motion } from "framer-motion";
const migrationPhases = [
  {
    step: "Assessment",
    description: "We analyze your current BI environment to understand complexity, dependencies, and potential challenges."
  },
  {
    step: "Planning",
    description: "We develop a detailed migration plan with timelines, resource requirements, and risk mitigation strategies."
  },
  {
    step: "Migration",
    description: "Our AI-powered tools handle the automated migration of reports, dashboards, and data models."
  },
  {
    step: "Validation",
    description: "We verify the migrated assets against the source system to ensure accuracy and completeness."
  },
  {
    step: "Optimization",
    description: "We fine-tune the migrated assets to take advantage of the target platform's unique capabilities."
  },
];
const MigrationProcess = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our migration process</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We follow a proven methodology to ensure successful BI migrations with minimal disruption to your business.
          </p>
        </div>
        <div className="relative">
          {migrationPhases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex items-start mb-8 last:mb-0"
            >
              {/* Number Circle */}
              <div className="relative z-10 flex-shrink-0 mr-6">
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-medium text-lg">
                  {index + 1}
                </div>
                {index < migrationPhases.length - 1 && (
                  <div className="absolute left-5 top-10 w-0.5 h-12 bg-blue-500 bg-opacity-30"></div>
                )}
              </div>
              {/* Step Card */}
              <div className="bg-white shadow-lg rounded-xl p-6 flex-grow border border-gray-200">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{phase.step}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default MigrationProcess;