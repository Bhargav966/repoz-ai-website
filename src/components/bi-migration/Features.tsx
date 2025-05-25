
import { Download, Upload, Repeat, BarChart4, Shield, Clock } from 'lucide-react';

const Features = () => {
  return (
    <section id="features" className="py-20 relative overflow-hidden">
      <div className="absolute top-40 right-0 w-96 h-96 bg-migrator-blue/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-migrator-accent/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="feature-chip mb-4">
            <span>Key Features</span>
          </div>
          <h2 className="section-heading">
            Transfer your analytics assets <br />without losing fidelity
          </h2>
          <p className="section-subheading">
            Migrator preserves the integrity of your reports and dashboards while enabling you to leverage the unique strengths of different BI platforms.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="platform-card group hover-scale">
            <div className="feature-icon-wrapper bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
           transition-all duration-300">
              <Repeat className="w-6 h-6 " />
            </div>
            <h3 className="text-xl font-semibold text-migrator-darkGray mb-2 font-display">
              Cross-Platform Migration
            </h3>
            <p className="text-muted-foreground">
              Convert dashboards between leading BI tools including Tableau, Power BI, Looker, Cognos, SAP BOBJ and OBIEE/OAS.
            </p>
          </div>
          
          {/* Feature 2 */}
          <div className="platform-card group hover-scale">
            <div className="feature-icon-wrapper bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
           transition-all duration-300">
              <BarChart4 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-migrator-darkGray mb-2 font-display">
              Visual Fidelity Preservation
            </h3>
            <p className="text-muted-foreground">
              Maintain the visual design, interactive elements, and data relationships of your original dashboards.
            </p>
          </div>
          
          {/* Feature 3 */}
          <div className="platform-card group hover-scale">
            <div className="feature-icon-wrapper bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
           transition-all duration-300">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-migrator-darkGray mb-2 font-display">
              Rapid Deployment
            </h3>
            <p className="text-muted-foreground">
              Cut migration time from weeks to hours with our automated conversion engine that handles the technical complexity.
            </p>
          </div>
          
          {/* Feature 4 */}
          <div className="platform-card group hover-scale">
            <div className="feature-icon-wrapper bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
           transition-all duration-300">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-migrator-darkGray mb-2 font-display">
              Batch Processing
            </h3>
            <p className="text-muted-foreground">
              Upload and convert multiple reports simultaneously with our bulk migration capabilities for enterprise needs.
            </p>
          </div>
          
          {/* Feature 5 */}
          <div className="platform-card group hover-scale">
            <div className="feature-icon-wrapper bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
           transition-all duration-300">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-migrator-darkGray mb-2 font-display">
              Security Compliance
            </h3>
            <p className="text-muted-foreground">
              Enterprise-grade security with data privacy controls and secure processing to meet regulatory requirements.
            </p>
          </div>
          
          {/* Feature 6 */}
          <div className="platform-card group hover-scale">
            <div className="feature-icon-wrapper bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
           transition-all duration-300">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-migrator-darkGray mb-2 font-display">
              Database Connectivity
            </h3>
            <p className="text-muted-foreground">
              Connect to all major data sources with our Premium plan, including data blending and cross-database joining capabilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
