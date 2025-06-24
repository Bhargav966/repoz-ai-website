
import { ArrowRight } from 'lucide-react';

const CallToAction = () => {
  return (
    <section id="try" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-migrator-blue/5 to-migrator-lightBlue/5 -z-10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMTk2RjMiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0aDR2MWgtNHYtMXptMC0yaDF2NWgtMXYtNXptMi0yaDF2OGgtMXYtOHptMi0yaDF2MTJoLTFWMzB6TTMwIDI0aDR2MWgtNHYtMXptMC0yaDF2NWgtMXYtNXptMi0yaDF2OGgtMXYtOHptMi0yaDF2MTJoLTFWMjB6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50 -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto glass-card rounded-3xl p-8 md:p-12 shadow-medium border border-white/50 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-migrator-blue to-migrator-lightBlue" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-migrator-accent/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-migrator-darkGray mb-4 font-display">
                Ready to streamline your BI migration?
              </h2>
              <p className="text-muted-foreground mb-8">
                Start with our free tier or contact us to discuss your enterprise migration needs. Our team is ready to help you make a smooth transition.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  target='_blank'
                  href="/try-for-free" 
                  className="px-6 py-3 text-white font-medium flex items-center justify-center gap-2 group bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-xl transition-all duration-300"
                >
                  Start Free Migration
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a 
                  href="/Contact" 
                  className="px-6 py-3 rounded-xl bg-white border border-border shadow-soft text-migrator-darkGray font-medium hover:shadow-medium transition-all duration-300 flex items-center justify-center hover:bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:text-white"
                >
                  Book a Demo
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-[320px] mx-auto relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-migrator-blue/20 to-migrator-accent/20 blur-2xl animate-pulse-soft" />
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-white/80 backdrop-blur-sm shadow-soft border border-white/70 flex items-center justify-center animate-float">
                    <div className="relative">
                      {/* UI icons that float around */}
                      <div className="absolute -top-16 -left-8 w-12 h-12 p-2 rounded-xl bg-white shadow-soft border border-border flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
                      <img width="48" height="48" src="https://img.icons8.com/color/48/tableau-software.png" alt="tableau-software"/>

                      </div>
                      
                      <div className="absolute -bottom-12 -right-10 w-12 h-12 p-2 rounded-xl bg-white shadow-soft border border-border flex items-center justify-center animate-float" style={{ animationDelay: '0.3s' }}>
                      <img width="48" height="48" src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="power-bi-2021"/>

                      </div>
                      
                      <div className="absolute -bottom-4 -left-14 w-12 h-12 p-2 rounded-xl bg-white shadow-soft border border-border flex items-center justify-center animate-float" style={{ animationDelay: '0.8s' }}>
                      <img width="48" height="48" src="https://img.icons8.com/color/48/google-looker.png" alt="google-looker"/>

                      </div>
                      
                      {/* Central logo */}
                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-migrator-blue to-migrator-lightBlue p-0.5 shadow-accent overflow-hidden svg-glow">
                        <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-migrator-blue">
                            <path d="m12 19-7-6 7-6" />
                            <path d="m19 19-7-6 7-6" />
                          </svg>
                        </div>
                      </div>
                      
                      {/* Animated rings */}
                      <div className="absolute inset-[-10px] rounded-full border border-migrator-blue/30 animate-pulse-soft" />
                      <div className="absolute inset-[-20px] rounded-full border border-migrator-blue/20 animate-pulse-soft" style={{ animationDelay: '0.5s' }} />
                      <div className="absolute inset-[-30px] rounded-full border border-migrator-blue/10 animate-pulse-soft" style={{ animationDelay: '1s' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
