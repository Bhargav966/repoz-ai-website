import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-migrator-gray to-white -z-10" />
      <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-b from-white/5 to-transparent -z-10" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-migrator-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-migrator-blue/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-border shadow-sm mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
            <span className="text-sm font-medium text-migrator-darkGray">Introducing the next generation of BI migration</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-migrator-darkGray mb-6 font-display animate-fade-in-delay-1">
            Seamlessly migrate between<br />
            <span className="bg-clip-text text-transparent  bg-blue-500">Business Intelligence Platforms</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-delay-2">
            Transform your BI Dashboards from Legacy to Tableau, Power BI, Looker, and more with a simple drag and drop. No coding required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-3">
        <a
          href="try-for-free"
          className="w-[250px] px-5 py-3 rounded-full  text-white font-medium  bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full transition-all duration-300 flex items-center justify-center"
        >
          Start Migrating Now
          <ArrowRight className="w-4 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
        <a
          href="#how-it-works"
          className="px-8 py-3 rounded-full bg-white border border-border shadow-soft text-migrator-darkGray font-medium hover:shadow-medium hover:bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:text-white transition-all duration-300"
        >
          See How It Works
        </a>
      </div>
        </div>

        {/* Dashboard Mockup */}
        <div className="mt-20 max-w-5xl mx-auto animate-fade-in-delay-3">
          <div className="relative">

            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/80 z-10 h-32 bottom-0 top-auto" />
            
            <img src="/AIMigrator.png" alt="Descriptive Alt Text" className="w-full h-full object-cover rounded-2xl shadow-medium border border-white/70"/>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;