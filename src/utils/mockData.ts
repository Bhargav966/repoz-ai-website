
import { PowerBIReport, TableauReport, ComparisonMetric } from '../types';

export const powerBIReports: PowerBIReport[] = [
  {
    id: "pbi-001",
    name: "Sales Overview",
    description: "Monthly sales performance across regions",
    author: "Alex Johnson",
    lastModified: "2023-11-15",
    workspace: "Sales Analytics",
    refreshDate: "2023-11-20",
    metrics: [
      { name: "Total Sales", value: 1250000, unit: "$" },
      { name: "Units Sold", value: 28500 },
      { name: "Avg Order Value", value: 175.50, unit: "$" }
    ]
  },
  {
    id: "pbi-002",
    name: "Marketing Campaign Results",
    description: "Performance metrics for Q4 campaigns",
    author: "Sarah Miller",
    lastModified: "2023-11-18",
    workspace: "Marketing",
    refreshDate: "2023-11-21",
    metrics: [
      { name: "Leads Generated", value: 5240 },
      { name: "Conversion Rate", value: 3.8, unit: "%" },
      { name: "Cost per Acquisition", value: 28.75, unit: "$" }
    ]
  },
  {
    id: "pbi-003",
    name: "Financial Performance",
    description: "Annual financial analysis and projections",
    author: "Michael Chen",
    lastModified: "2023-11-10",
    workspace: "Finance",
    refreshDate: "2023-11-19",
    metrics: [
      { name: "Revenue", value: 12500000, unit: "$" },
      { name: "Expenses", value: 8750000, unit: "$" },
      { name: "Profit Margin", value: 30, unit: "%" }
    ]
  },
  {
    id: "pbi-004",
    name: "Customer Demographics",
    description: "Analysis of customer segments and behavior",
    author: "Emma Wilson",
    lastModified: "2023-11-12",
    workspace: "Customer Insights",
    refreshDate: "2023-11-18",
    metrics: [
      { name: "Total Customers", value: 125000 },
      { name: "Retention Rate", value: 78.5, unit: "%" },
      { name: "Customer Lifetime Value", value: 850, unit: "$" }
    ]
  },
  {
    id: "pbi-005",
    name: "Supply Chain Analytics",
    description: "Inventory and logistics performance tracking",
    author: "David Rodriguez",
    lastModified: "2023-11-08",
    workspace: "Operations",
    refreshDate: "2023-11-17",
    metrics: [
      { name: "Inventory Turnover", value: 12.8 },
      { name: "Order Fulfillment Time", value: 2.3, unit: "days" },
      { name: "Shipping Costs", value: 450000, unit: "$" }
    ]
  }
];

export const tableauReports: TableauReport[] = [
  {
    id: "tab-001",
    name: "Sales Performance",
    description: "Regional sales analysis and comparisons",
    author: "Robert Smith",
    lastModified: "2023-10-25",
    project: "Sales Analytics",
    site: "Corporate",
    metrics: [
      { name: "Total Sales", value: 1235000, unit: "$" },
      { name: "Units Sold", value: 28250 },
      { name: "Avg Order Value", value: 172.80, unit: "$" }
    ]
  },
  {
    id: "tab-002",
    name: "Marketing Effectiveness",
    description: "Campaign performance and ROI analysis",
    author: "Jennifer Lee",
    lastModified: "2023-10-30",
    project: "Marketing",
    site: "Corporate",
    metrics: [
      { name: "Leads Generated", value: 5180 },
      { name: "Conversion Rate", value: 3.6, unit: "%" },
      { name: "Cost per Acquisition", value: 29.50, unit: "$" }
    ]
  },
  {
    id: "tab-003",
    name: "Annual Financial Report",
    description: "Yearly financial performance overview",
    author: "Thomas Baker",
    lastModified: "2023-10-15",
    project: "Finance",
    site: "Executive",
    metrics: [
      { name: "Revenue", value: 12300000, unit: "$" },
      { name: "Expenses", value: 8900000, unit: "$" },
      { name: "Profit Margin", value: 27.6, unit: "%" }
    ]
  },
  {
    id: "tab-004",
    name: "Customer Segmentation",
    description: "Customer profiles and purchasing patterns",
    author: "Olivia Garcia",
    lastModified: "2023-10-20",
    project: "Customer Analytics",
    site: "Marketing",
    metrics: [
      { name: "Total Customers", value: 123500 },
      { name: "Retention Rate", value: 76.8, unit: "%" },
      { name: "Customer Lifetime Value", value: 830, unit: "$" }
    ]
  },
  {
    id: "tab-005",
    name: "Supply Chain Monitoring",
    description: "End-to-end supply chain performance metrics",
    author: "William Johnson",
    lastModified: "2023-10-18",
    project: "Operations",
    site: "Logistics",
    metrics: [
      { name: "Inventory Turnover", value: 12.2 },
      { name: "Order Fulfillment Time", value: 2.5, unit: "days" },
      { name: "Shipping Costs", value: 465000, unit: "$" }
    ]
  }
];

export const generateComparisonMetrics = (
  powerBIReport: PowerBIReport, 
  tableauReport: TableauReport
): ComparisonMetric[] => {
  // Combine metrics from both reports
  const metricNames = new Set([
    ...powerBIReport.metrics.map(m => m.name),
    ...tableauReport.metrics.map(m => m.name)
  ]);
  
  return Array.from(metricNames).map(name => {
    const powerBIMetric = powerBIReport.metrics.find(m => m.name === name);
    const tableauMetric = tableauReport.metrics.find(m => m.name === name);
    
    const powerBIValue = powerBIMetric?.value || 0;
    const tableauValue = tableauMetric?.value || 0;
    const difference = powerBIValue - tableauValue;
    const percentageDiff = tableauValue === 0 
      ? 0 
      : (difference / tableauValue) * 100;
    
    return {
      name,
      powerBIValue,
      tableauValue,
      difference,
      percentageDiff,
      unit: powerBIMetric?.unit || tableauMetric?.unit
    };
  });
};
