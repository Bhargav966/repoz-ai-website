import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/reporteta/Navbar";
import EstimatorForm from "@/components/reporteta/EstimatorForm";
import ResultsSection from "@/components/reporteta/ResultsSection";
import { Calculator, Link, MoveRight } from "lucide-react";
import LayoutHeader from "@/components/layout/header";
import ContactFormModal from "@/components/common/ContactForm";

const ReportETAIndex = () => {
  const [activeTab, setActiveTab] = useState("estimator");
  const [resultsTab, setResultsTab] = useState("summary"); // New state for results section tab
  const [apiData, setApiData] = useState(null); // State to store API response

  const handleStartChatClick = () => {
    setResultsTab("ai-chat");
  };

  // Function to handle radio button changes in ResultsSection
  const handleResultsTabChange = (value: string) => {
    setResultsTab(value);
  };

  const [isModalOpen, setModalOpen] = useState(false);
  
    useEffect(() => {
      const shouldShow = sessionStorage.getItem('showContactFormAfterNavigation');
      if (shouldShow === 'true') {
        console.log('Showing contact form after navigation to Viz Agent with 3 second delay');
        
        // Set a 3-second delay before showing the modal
        const timer = setTimeout(() => {
          setModalOpen(true);
        }, 3000);
  
        // Cleanup timer if component unmounts
        return () => clearTimeout(timer);
      }
    }, []);
  
    const handleFormSuccess = () => {
      console.log('Form submitted successfully, closing modal');
      setModalOpen(false);
    };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-blue-50">
      
    
      <LayoutHeader />
      
      

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-12 max-w-3xl py-[50px]">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
           <nav className="w-full bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100 px-6 py-4">
                 <div className="max-w-7xl mx-auto ml-[-25px] flex items-center justify-between">
                   <div className="flex items-center space-x-2 ">
                     <div className="ml-4 bg-gradient-to-r from-blue-500 to-indigo-500 w-8 h-8 rounded-lg grid place-items-center">
                       <div className="text-white font-bold text-sm">AI</div>
                     </div>
                     <h1>Instant Estimator</h1>
                   </div>
                 </div>
            </nav>
          </h1>
          <p className="text-gray-600">
            We analyze your dashboard components and provide an accurate migration
            estimate in seconds. Upload your files and let our AI handle the complexity.
          </p>
        </div>
        <section className="mt-10 mb-10">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {/* Step 1 */}
                <div className="relative flex flex-col items-center text-center">
                  <div className="glass-card p-6 rounded-xl relative z-10 flex flex-col items-center justify-center h-full">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mb-4">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                        ></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Easy Upload
                    </h3>
                    <p className="text-gray-500">
                      Simply drag & drop your Tableau workbook files.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex flex-col items-center text-center">
                  <div className="glass-card p-6 rounded-xl relative z-10 flex flex-col items-center justify-center h-full">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mb-4">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 17v-2m3 4v-4m3 2v-6m2 10h.01M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        ></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Detailed Analysis
                    </h3>
                    <p className="text-gray-500">
                      See tables, calculations, and visualizations at a glance.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex flex-col items-center text-center">
                  <div className="glass-card p-6 rounded-xl relative z-10 flex flex-col items-center justify-center h-full">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mb-4">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        ></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      AI Assistant
                    </h3>
                    <p className="text-gray-500">
                      Chat with AI to explore your report's metadata in depth.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid md:grid-cols-[240px,1fr] gap-8">
          {/* Sidebar and Main Content */}
          <div className="space-y-6">
            <Tabs
              defaultValue={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="flex flex-col h-auto bg-gray-100 p-1 gap-1">
                <TabsTrigger
                  value="estimator"
                  className="justify-start data-[state=active]:bg-white data-[state=active]:shadow-sm px-4 py-2.5 h-auto"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <MoveRight className="h-4 w-4 text-blue-600" />
                    </div>
                    <span>Estimator</span>
                  </div>
                </TabsTrigger>

              </TabsList>
            </Tabs>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">
                Need Help?
              </h3>
              <p className="text-xs text-blue-700 mb-3">
                Our AI assistant can guide you through the estimation process and
                answer any questions.
              </p>
              <div className="pt-1 border-t border-blue-100">
                <button
                  className="text-xs text-blue-600 font-medium hover:text-blue-800"
                  onClick={handleStartChatClick}
                >
                  Start Chat →
                </button>
              </div>
            </div>
          </div>

          {/* Tab content area */}
          <div>
            <Tabs
              defaultValue={activeTab}
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsContent value="estimator" className="m-0">
                <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 mb-8">
                  {/* Pass setApiData as onResults */}
                  <EstimatorForm onResults={setApiData} />
                </div>

                <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
                  {/* Pass the API response data to the ResultsSection */}
                  <ResultsSection
                    selectedTab={resultsTab}
                    onTabChange={handleResultsTabChange}
                    apiData={apiData}
                  />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
};

export default ReportETAIndex;