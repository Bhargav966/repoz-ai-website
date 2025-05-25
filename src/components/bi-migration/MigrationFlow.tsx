import { ArrowRight } from 'lucide-react';

const MigrationFlow = () => {
  return (
    <section id="how-it-works" className="py-20 bg-migrator-gray relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-migrator-gray -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="feature-chip mb-4">
            <span>How It Works</span>
          </div>
          <h2 className="section-heading">
            Simple 3-step migration process
          </h2>
          <p className="section-subheading">
            Migrator's intuitive workflow makes moving between BI platforms effortless, requiring no special technical skills.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="absolute top-28 left-0 right-0 h-0.5 bg-migrator-accent/30 hidden md:block" />

            {/* Step 1 */}
            <div className="relative h-full flex flex-col">
              <div className="glass-card p-8 rounded-2xl relative z-10 flex flex-col items-center text-center hover-scale h-full">
                <div className="w-12 h-12  text-white flex items-center justify-center font-bold text-lg mb-6 bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full transition-all duration-300">1</div>
                <h3 className="text-xl font-semibold text-migrator-darkGray mb-4 font-display">Select Source Platform</h3>
                <p className="text-muted-foreground mb-6">Choose your current BI platform and upload your dashboard or report file.</p>
                <div className="flex gap-2 justify-center mt-auto">
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/color/48/tableau-software.png" alt="tableau-software"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="power-bi-2021"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/color/48/google-looker.png" alt="google-looker"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://www.svgrepo.com/show/374022/qlikview.svg" alt="qlikview"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://logowik.com/content/uploads/images/ibm-cognos5039.logowik.com.webp" alt="ibm-cognos"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/color/48/oracle-logo.png" alt="oracle-logo"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/color/48/sap.png" alt="sap"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                  <img width="48" height="48" src="https://jbarber2016.gallerycdn.vsassets.io/extensions/jbarber2016/vsts-ssrs-deploy/1.0.1/1568049475931/Microsoft.VisualStudio.Services.Icons.Default" alt="ssrs"/>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex absolute top-28 right-0 transform -translate-y-1/2 translate-x-1/2 z-20">
                <ArrowRight className="w-6 h-6 text-migrator-accent" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative h-full flex flex-col">
              <div className="glass-card p-8 rounded-2xl relative z-10 flex flex-col items-center text-center hover-scale h-full">
                <div className="w-12 h-12  text-white flex items-center justify-center font-bold text-lg mb-6 bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full transition-all duration-300">2</div>
                <h3 className="text-xl font-semibold text-migrator-darkGray mb-4 font-display">Select Target Platform</h3>
                <p className="text-muted-foreground mb-6">Choose which BI platform you want to convert your report to.</p>
                <div className="flex gap-3 justify-center mt-auto">
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/color/48/tableau-software.png" alt="tableau-software"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="power-bi-2021"/>
                  </div>
                  <div className="w-8 h-8 p-1 rounded-lg bg-white shadow-sm border border-border flex items-center justify-center">
                    <img width="48" height="48" src="https://img.icons8.com/color/48/google-looker.png" alt="google-looker"/>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex absolute top-28 right-0 transform -translate-y-1/2 translate-x-1/2 z-20">
                <ArrowRight className="w-6 h-6 text-migrator-accent" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative h-full flex flex-col">
              <div className="glass-card p-8 rounded-2xl relative z-10 flex flex-col items-center text-center hover-scale h-full">
                <div className="w-12 h-12 text-white flex items-center justify-center font-bold text-lg mb-6 bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full transition-all duration-300">3</div>
                <h3 className="text-xl font-semibold text-migrator-darkGray mb-4 font-display">Download Converted File</h3>
                <p className="text-muted-foreground mb-6">The conversion happens automatically. Just download your new file and open it in the target platform.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MigrationFlow;