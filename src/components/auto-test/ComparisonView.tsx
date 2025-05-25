
import React from 'react';
import { useReportContext } from '@/context/ReportContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown } from "lucide-react";

const ComparisonView: React.FC = () => {
  const { selectedPowerBI, selectedTableau, comparisonMetrics } = useReportContext();
  
  if (!selectedPowerBI || !selectedTableau) {
    return null;
  }

  // Prepare chart data
  const chartData = comparisonMetrics.map((metric) => ({
    name: metric.name,
    PowerBI: metric.powerBIValue,
    Tableau: metric.tableauValue,
    unit: metric.unit || '',
  }));

  return (
    <ScrollArea className="h-[calc(100vh-120px)]">
      <div className="container mx-auto py-8 animate-fade-in space-y-12">
        {/* Summary Section */}
        {/* <section className="bg-card shadow-md rounded-lg border p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Comparison Summary</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-background rounded-lg border-2 border-powerbi/30 shadow-lg overflow-hidden">
              <div className="bg-powerbi/10 p-4 border-b border-powerbi/30">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-4 h-4 bg-powerbi rounded-full"></div>
                  <h3 className="text-xl font-bold">Power BI</h3>
                </div>
                <h4 className="text-2xl font-semibold mb-1">{selectedPowerBI.name}</h4>
              </div>
              <div className="p-5">
                <p className="text-sm text-muted-foreground mb-4">{selectedPowerBI.description}</p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="font-medium">Workspace:</span>
                    <span className="text-right">{selectedPowerBI.workspace}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="font-medium">Last Modified:</span>
                    <span className="text-right">{selectedPowerBI.lastModified}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Last Refresh:</span>
                    <span className="text-right">{selectedPowerBI.refreshDate}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-background rounded-lg border-2 border-tableau/30 shadow-lg overflow-hidden">
              <div className="bg-tableau/10 p-4 border-b border-tableau/30">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-4 h-4 bg-tableau rounded-full"></div>
                  <h3 className="text-xl font-bold">Tableau</h3>
                </div>
                <h4 className="text-2xl font-semibold mb-1">{selectedTableau.name}</h4>
              </div>
              <div className="p-5">
                <p className="text-sm text-muted-foreground mb-4">{selectedTableau.description}</p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="font-medium">Project:</span>
                    <span className="text-right">{selectedTableau.project}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="font-medium">Site:</span>
                    <span className="text-right">{selectedTableau.site}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Last Modified:</span>
                    <span className="text-right">{selectedTableau.lastModified}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-background shadow-sm rounded-lg border p-6">
            <h3 className="text-xl font-bold mb-6">Metrics Overview</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name, entry) => {
                      const unit = entry.payload.unit || '';
                      return [`${value}${unit}`, name];
                    }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                  <Legend />
                  <Bar dataKey="PowerBI" fill="#F2C811" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Tableau" fill="#E97627" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section> */}
        
        {/* Embedded Reports Section */}
        <section className="bg-card shadow-md rounded-lg border-2 p-8">
          {/* <h2 className="text-3xl font-bold mb-6 text-center">Side-by-Side Comparison</h2> */}
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <div className="space-y-3">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-4 h-4 bg-tableau rounded-full bg-blue-500"></div>
                <h3 className="text-xl font-bold">Tableau Embedded Report</h3>
              </div>
              <div className="bg-background shadow-lg shadow-blue-300 rounded-lg border-2  aspect-video flex items-center justify-center overflow-hidden">
                <div className="w-full h-full flex flex-col items-center justify-center p-4">
                  {/* In a real app, this would be the embedded Tableau iframe */}
                  <div className="text-center">
                    <div className="mb-2 flex justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 48 48" fill="none" className="text-tableau">
                        <rect width="48" height="48" rx="6" fill="currentColor" />
                        <path d="M24 12V16H20V20H16V16H12V12H16V8H20V12H24Z" fill="white" />
                        <path d="M36 12V16H32V20H28V16H24V12H28V8H32V12H36Z" fill="white" />
                        <path d="M24 24V28H20V32H16V28H12V24H16V20H20V24H24Z" fill="white" />
                        <path d="M36 24V28H32V32H28V28H24V24H28V20H32V24H36Z" fill="white" />
                        <path d="M24 36V40H20V44H16V40H12V36H16V32H20V36H24Z" fill="white" />
                        <path d="M36 36V40H32V44H28V40H24V36H28V32H32V36H36Z" fill="white" />
                      </svg>
                    </div>
                    <p className="text-lg font-medium">{selectedTableau.name}</p>
                    <p className="text-sm text-muted-foreground mt-2">Project: <span className='text-blue-700'>{selectedTableau.project}</span></p>
                    
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-4 h-4 bg-powerbi rounded-full bg-blue-500"></div>
                <h3 className="text-xl font-bold">Power BI Embedded Report</h3>
              </div>
              <div className="bg-background shadow-lg shadow-blue-300 rounded-lg border-2  aspect-video flex items-center justify-center overflow-hidden">
                <div className="w-full h-full flex flex-col items-center justify-center p-4">
                  {/* In a real app, this would be the embedded Power BI iframe */}
                  <div className="text-center">
                    <div className="mb-2 flex justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 48 48" fill="none" className="text-powerbi">
                        <rect width="48" height="48" rx="6" fill="currentColor" />
                        <path d="M31 14H17C15.8954 14 15 14.8954 15 16V32C15 33.1046 15.8954 34 17 34H31C32.1046 34 33 33.1046 33 32V16C33 14.8954 32.1046 14 31 14Z" fill="white" />
                        <rect x="19" y="18" width="4" height="12" fill="currentColor" />
                        <rect x="25" y="22" width="4" height="8" fill="currentColor" />
                      </svg>
                    </div>
                    <p className="text-lg font-medium">{selectedPowerBI.name}</p>
                    <p className="text-sm text-muted-foreground mt-2">Workspace: <span className='text-blue-700'>{selectedPowerBI.workspace}</span></p>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-muted">
            <div className="flex items-center mb-2">
              <ChevronDown className="mr-2 h-5 w-5 text-muted-foreground" />
              <h4 className="font-semibold">Implementation Notes</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              In a production environment, these placeholders would be replaced with actual embedded reports using the Power BI and Tableau embedding SDKs.
            </p>
          </div>
        </section>
        
        {/* Detailed Analysis Section */}
        {/* <section className="bg-card shadow-md rounded-lg border p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Detailed Metrics Analysis</h2>
          
          <div className="overflow-hidden rounded-lg border shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted/40 border-b">
                    <th className="px-6 py-4 text-left font-semibold text-foreground">Metric</th>
                    <th className="px-6 py-4 text-right font-semibold text-foreground">Power BI</th>
                    <th className="px-6 py-4 text-right font-semibold text-foreground">Tableau</th>
                    <th className="px-6 py-4 text-right font-semibold text-foreground">Difference</th>
                    <th className="px-6 py-4 text-right font-semibold text-foreground">% Diff</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonMetrics.map((metric, index) => (
                    <tr 
                      key={index} 
                      className={`
                        ${index % 2 === 0 ? 'bg-background' : 'bg-muted/10'}
                        border-b border-muted/30 hover:bg-muted/20 transition-colors
                      `}
                    >
                      <td className="px-6 py-4 font-medium">{metric.name}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono">{metric.powerBIValue}{metric.unit || ''}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono">{metric.tableauValue}{metric.unit || ''}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-mono">{metric.difference.toFixed(2)}{metric.unit || ''}</span>
                      </td>
                      <td className={`px-6 py-4 text-right font-medium ${
                        metric.percentageDiff > 0 
                          ? 'text-green-600 dark:text-green-500' 
                          : metric.percentageDiff < 0 
                            ? 'text-red-600 dark:text-red-500' 
                            : ''
                      }`}>
                        <span className="font-mono">{metric.percentageDiff.toFixed(2)}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section> */}
      </div>
    </ScrollArea>
  );
};

export default ComparisonView;
