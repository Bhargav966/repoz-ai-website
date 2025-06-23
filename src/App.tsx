
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import BiMigration from "./components/bi-migration";
import Agentforce from "./pages/products/Agentforce";
import AIAgents from "./pages/products/AIAgents";
import Tableau from "./pages/services/Tableau";
import Industries from "./pages/industries/Index";
import PageTransition from "./components/transitions/PageTransition";
import { useEffect } from "react";
import TableauNext from "./pages/services/tableau/next";
import TableauCloudMigration from "./pages/services/tableau/tableau-server-to-cloud";
import TableauAccelerators from "./pages/services/tableau/tableau-accelerators";
import TableauConsulting from "./pages/services/tableau/consulting";
import TableauGallery from "./pages/services/tableau/gallery";
import PowerBI from "./pages/services/power-bi";
import PowerPlatform from "./pages/services/power-bi/platform";
import FabricMigration from "./pages/services/power-bi/fabric-migration";
import Implementation from "./pages/services/power-bi/implementation";
import Consulting from "./pages/services/power-bi/consulting";
import Gallery from "./pages/services/power-bi/gallery";
import Salesforce from "./pages/services/salesforce";
import DataCloud from "./pages/services/salesforce/data-cloud";
import Snowflakes from "./pages/services/snowflake";
import DataWarehouse from "./pages/services/snowflake/data-warehouse";
import Optimization from "./pages/services/snowflake/optimization";
import AIConsulting from "./pages/services/ai-consulting";
import AITransformationPage from "./pages/services/ai-consulting/transformation";
import AIImplementationPage from "./pages/services/ai-consulting/implementation";
import StrategyPage from "./pages/services/ai-consulting/strategy";
import Sap from "./pages/services/sap";
import SAPBusinessDataCloud from "./pages/services/sap/business-data-cloud";
import SAPIntegration from "./pages/services/sap/integration";
import SAPConsulting from "./pages/services/sap/consulting";
import Agentforces from "./pages/services/salesforce/agentforce";
import Implementations from "./pages/services/snowflake/implementation";
import Consultings from "./pages/services/snowflake/consulting";
import FinanceAnalytics from "./pages/industries/finance";
import HealthcareAnalytics from "./pages/industries/healthcare";
import RetailAnalytics from "./pages/industries/retail";
import ManufacturingAnalytics from "./pages/industries/manufacturing";
import HumanResourceAnalytics from "./pages/industries/hr";
import Blog from "./pages/blog";
import ContactForm from "./pages/Contact";
import Products from "./pages/products/Products";
import Services from "./pages/services/services";
import IntelligentAgents from "./pages/products/Agentforce/intelligent-agents";
import AgentStudio from "./pages/products/Agentforce/studio";
import IndustrySolutions from "./pages/products/Agentforce/solutions";
import BiDataEngineering from "./pages/products/AIAgents";

import BigratorIndex from "./pages/smart-ai-migrator";
import TraceLogicIndex from "./pages/lineage-x";
import ReportETAIndex from "./pages/report-eta";
import AutoTestIndex from "./pages/auto-test";
import GlassCard from "./components/home/try-for-free";
import VizAgentIndex from "./pages/viz-agent";
import PowerBiReportIndex from "./pages/vizagent/power-bi-report";
import AgentStudioImplementationIndex from "./components/agent-studio-implementation/pages/Index";
import AgenticAnalytics from "./pages/services/agentic-analytics";
import TableauNextAgentforce from "./pages/services/agentic-analytics/tableau-next-agentforce";
import MicrosoftCopilotDataAgent from "./pages/services/agentic-analytics/microsoft-copilot-data-agent";
import HubspotLoader from "./components/HubSpotLoader";
import Showcase from "./pages/Showcase";
import SalesforceConsulting from "./pages/services/salesforce/consulting";
import ChatModal from "./context/ChatModal";
import Demo from "./pages/Demo";
import PowerBIViewer from "./pages/services/power-bi/PowerBIViewer";
import TableauViewer from "./pages/services/tableau/TableauViewer";






const queryClient = new QueryClient();

const AppRoutes = () => {
  const location = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <PageTransition location={location.pathname}>
      <Routes>
        <Route path="/" element={<Index />} />
          
        {/* Product Routes */}
        <Route path="/products" element={<Products />} />
        <Route path="/bi-migration" element={<BiMigration />} />
        <Route path="/products/agentforce" element={<Agentforce />} />
        <Route path="/products/ai-agents" element={<BiDataEngineering />} />
        <Route path="/products/Agentforce/intelligent-agents" element={<IntelligentAgents />} />
        <Route path="/products/Agentforce/studio" element={<AgentStudio />} />
        <Route path="/products/Agentforce/solutions" element={<IndustrySolutions />} />
        <Route path="/products/agent-studio-implementation" element={<AgentStudioImplementationIndex />} />
        
        {/* Service Routes */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/tableau" element={<Tableau />} />
        <Route path="/services/tableau/next" element={<TableauNext />} />
        <Route path="/services/tableau/tableau-server-to-cloud" element={<TableauCloudMigration />} />
        <Route path="/services/tableau/tableau-accelerators" element={<TableauAccelerators />} />
        <Route path="/services/tableau/consulting" element={<TableauConsulting />}/>
        <Route path="/services/tableau/gallery" element={<TableauGallery />}/>
        <Route path="/services/power-bi" element={<PowerBI />}/>
        <Route path="/services/power-bi/platform" element={<PowerPlatform />} />
        <Route path="/services/power-bi/fabric-migration" element={<FabricMigration />} />
        <Route path="/services/power-bi/implementation" element={<Implementation />} />
        <Route path="/services/power-bi/consulting" element={<Consulting />} />
        <Route path="/services/power-bi/gallery" element={<Gallery />} />
        <Route path="/services/salesforce" element={<Salesforce />} />
        <Route path="/services/salesforce/data-cloud" element={<DataCloud />} />
        <Route path="/services/salesforce/agentforce" element={<Agentforces />} />
        <Route path="/services/salesforce/consulting" element={<SalesforceConsulting />} />
        <Route path="/services/snowflake" element={<Snowflakes />} />
        <Route path="/services/snowflake/data-warehouse" element={<DataWarehouse />} />
        <Route path="/services/snowflake/implementation" element={<Implementations />} />
        <Route path="/services/snowflake/optimization" element={<Optimization />} />
        <Route path="/services/snowflake/consulting" element={<Consultings />} />
        <Route path="/services/ai-consulting" element={<AIConsulting />} />
        <Route path="/services/ai-consulting/transformation" element={<AITransformationPage />} />
        <Route path="/services/ai-consulting/implementation" element={<AIImplementationPage />} />
        <Route path="/services/ai-consulting/strategy" element={<StrategyPage />} />
        <Route path="/services/sap" element={<Sap />} />
        <Route path="/services/sap/business-data-cloud" element={<SAPBusinessDataCloud />} />
        <Route path="/services/sap/integration" element={<SAPIntegration />} />
        <Route path="/services/sap/consulting" element={<SAPConsulting />} />
        {/* Industry Routes */}
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/finance" element={<FinanceAnalytics />} />
        <Route path="/industries/healthcare" element={<HealthcareAnalytics />} />
        <Route path="/industries/retail" element={<RetailAnalytics />} />
        <Route path="/industries/manufacturing" element={<ManufacturingAnalytics />} />
        <Route path="/industries/hr" element={<HumanResourceAnalytics />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/Contact" element={<ContactForm />} />
        <Route path="/try-for-free" element={<GlassCard />} />
        
        

        {/* Bigrator Routes */}
        <Route path="/smart-ai-migrator" element={<BigratorIndex />} />

        <Route path="/lineage-x" element={<TraceLogicIndex />} />

        <Route path="/report-eta" element={<ReportETAIndex />} />

        <Route path="/auto-test" element={<AutoTestIndex />} />

        <Route path="/viz-agent" element={<VizAgentIndex />} />

        <Route path="/power-bi-report" element={<PowerBiReportIndex />} />

        <Route path="/services/agentic-analytics" element={<AgenticAnalytics/>}/>

        <Route path="/services/agentic-analytics/tableau-next-agentforce" element={<TableauNextAgentforce/>}/>
        <Route path="/services/agentic-analytics/microsoft-copilot-data-agent" element={<MicrosoftCopilotDataAgent/>}/>

        <Route path="/HubSpotLoader" element={<HubspotLoader/>}/>

        <Route path="/showcase" element={<Showcase/>}/>

        <Route path="/chatmodal" element={<ChatModal isOpen={false} onClose={function (): void {
          throw new Error("Function not implemented.");
        } }/>}/>
        <Route path='/demos' element={<Demo/>}/>

        <Route path="/services/power-bi/powerbiviewer" element={<PowerBIViewer/>}/>

        <Route path="/services/tableau/tableauviewer" element={<TableauViewer/>}/>
                 {/* Add more routes as needed */}

        {/* Catch-all route for 404 Not Found */}
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <HubspotLoader /> {/* This will ensure script loads on every route */}
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
