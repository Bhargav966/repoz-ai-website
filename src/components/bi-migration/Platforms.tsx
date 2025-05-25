
const Platforms = () => {
  const platforms = [
    {
      name: "Tableau",
      color: "#0078D4",
      icon: (
        <img width="48" height="48" src="https://img.icons8.com/color/48/tableau-software.png" alt="tableau-software"/>
      ),
      source: true,
      destination: true,
    },
    {
      name: "Power BI",
      color: "#E73C68",
      icon: (
        <img width="48" height="48" src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="power-bi-2021"/>
      ),
      source: true,
      destination: true,
    },
    {
      name: "Looker",
      color: "#5B8AF0",
      icon: (
        <img width="48" height="48" src="https://img.icons8.com/color/48/google-looker.png" alt="google-looker"/>

      ),
      source: true,
      destination: true,
    },
    {
      name: "Qlik",
      color: "#4CAF50",
      icon: (
        <img width="48" height="48" src="https://www.svgrepo.com/show/374022/qlikview.svg" alt="qlikview"/>

      ),
      source: true,
      destination: false,
    },
    {
      name: "Cognos",
      color: "#FFA500",
      icon: (
        <img width="48" height="48" src="https://logowik.com/content/uploads/images/ibm-cognos5039.logowik.com.webp" alt="ibm-cognos"/>

      ),
      source: true,
      destination: false,
    },
    {
      name: "Oracle",
      color: "#4CAF50",
      icon: (
        <img width="48" height="48" src="https://img.icons8.com/color/48/oracle-logo.png" alt="oracle-logo"/>

      ),
      source: true,
      destination: false,
    },
    {
      name: "SAP BOBJ",
      color: "#0077B5",
      icon: (
        <img width="48" height="48" src="https://img.icons8.com/color/48/sap.png" alt="sap"/>

      ),
      source: true,
      destination: false,
    },
   
    {
      name: "SSRS",
      color: "#4CAF50",
      icon: (
        <img width="48" height="48" src="https://jbarber2016.gallerycdn.vsassets.io/extensions/jbarber2016/vsts-ssrs-deploy/1.0.1/1568049475931/Microsoft.VisualStudio.Services.Icons.Default" alt="ssrs"/>

      ),
      source: true,
      destination: false,
    },
    
  ];

  return (
    <section id="platforms" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-migrator-gray/50 to-transparent -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-migrator-blue/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="feature-chip mb-4">
            <span>Supported Platforms</span>
          </div>
          <h2 className="section-heading">
            Connect your favorite BI tools
          </h2>
          <p className="section-subheading">
            Migrator supports a wide range of business intelligence platforms, with both source and destination capabilities.
          </p>
        </div>
        
        {/* Grid layout */}
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {platforms.map((platform) => (
            <div 
            key={platform.name} 
            className="platform-card"
            style={{ borderTopColor: platform.color, borderTopWidth: '3px' }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-3" style={{ color: platform.color }}>
                  {platform.icon}
                </div>
                <h3 className="font-semibold text-migrator-darkGray mb-3 font-display">{platform.name}</h3>
                <div className="flex gap-3 mt-1">
                  {platform.source && (
                    <div className="px-2 py-1 rounded-full bg-migrator-blue/10 text-migrator-blue text-xs font-medium">
                      Source
                    </div>
                  )}
                  {platform.destination && (
                    <div className="px-2 py-1 rounded-full bg-migrator-accent/10 text-migrator-accent text-xs font-medium">
                      Destination
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;