
import { Check } from 'lucide-react';

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-migrator-gray relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-migrator-gray -z-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-migrator-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-migrator-blue/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="feature-chip mb-4">
            <span>Pricing</span>
          </div>
          <h2 className="section-heading">
            Choose the right plan for your needs
          </h2>
          <p className="section-subheading">
            From individual projects to enterprise-wide migrations, we have a plan that fits your requirements.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Basic plan */}
          <div className="glass-card p-8 rounded-2xl relative z-10 transition-all duration-300 hover:shadow-medium hover:border-migrator-blue/30">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-migrator-darkGray mb-2 font-display">Basic</h3>
              <p className="text-muted-foreground">Perfect for individual users and small teams</p>
            </div>
            
            <div className="mb-6">
              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold text-migrator-darkGray font-display">Free</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Limited to Excel source files</p>
            </div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Supports only Excel as the data source</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Excel file must contain an Integer Column (values with only numbers)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">TWBX file size should not exceed 25 MB</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Only a single Excel file should be present in TWBX</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">The source file extension can only be .xlsx, not .xls</span>
              </li>
            </ul>
            
            <a target='_blank' href="/try-for-free">
            <button className="w-full py-3 rounded-xl bg-white border border-border shadow-soft text-migrator-darkGray font-medium hover:shadow-medium transition-all duration-300 hover:bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:text-white">
              Get Started
            </button>
            </a>
          </div>
          
          {/* Premium plan */}
          <div className="glass-card p-8 rounded-2xl relative z-10 border-migrator-blue/30 shadow-accent/20 transition-all duration-300 hover:shadow-accent/30">
            <div className="absolute top-0 right-8 px-3 py-1 rounded-b-lg bg-gradient-to-r from-migrator-blue to-migrator-lightBlue text-white text-xs font-medium">
              RECOMMENDED
            </div>
            
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-migrator-darkGray mb-2 font-display">Premium</h3>
              <p className="text-muted-foreground">For businesses with advanced migration needs</p>
            </div>
            
            <div className="mb-6">
              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold text-migrator-darkGray font-display">Custom</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Contact us for pricing</p>
            </div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Supports all major database connections</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Data blending, cross-database joining, and parameters</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Enhanced and dedicated support options</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Priority access to new updates and features</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Bulk upload and direct connection to source application</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-migrator-darkGray">Visualizations, row-level security, and custom charts</span>
              </li>
            </ul>
            
            <a href="/contact">
            <button className="w-full py-3 bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-xl transition-all duration-300 text-white font-medium ">
              Contact Sales
            </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
