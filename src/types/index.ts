
export interface Report {
  id: string;
  name: string;
  description: string;
  author: string;
  lastModified: string;
  metrics: Metric[];
  thumbnailUrl?: string;
}

export interface Metric {
  name: string;
  value: number;
  unit?: string;
}

export interface PowerBIReport extends Report {
  workspace: string;
  refreshDate: string;
}

export interface TableauReport extends Report {
  project: string;
  site: string;
}

export interface ComparisonMetric {
  name: string;
  powerBIValue: number;
  tableauValue: number;
  difference: number;
  percentageDiff: number;
  unit?: string;
}
